// lib/supabaseClient.ts
import { createClient, type SupabaseClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const rawSupabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

const CSV_TABLE_MAP: Record<string, string> = {
  cluster_tipologi: "/data/cluster_tipologi.csv",
  cluster_infrastruktur: "/data/cluster_infrastruktur.csv",
  cluster_ekonomi: "/data/cluster_ekonomi.csv",
  cluster_kesehatan: "/data/cluster_kesehatan.csv",
  cluster_pendidikan: "/data/cluster_pendidikan.csv",
  cluster_lingkungan: "/data/cluster_lingkungan.csv",
  cluster_digital: "/data/cluster_digital.csv",
}

const STRING_COLUMNS = new Set([
  "IDDESA",
  "NAMA_KAB",
  "NAMA_KEC",
  "NAMA_DESA",
  "label",
  "final_label",
  "cluster_label",
  "cluster_label_detail",
  "kategori_digital",
  "kategori_lingkungan",
  "kategori_pendidikan",
  "kategori_ekonomi",
  "kategori_kesehatan",
  "kategori_infrastruktur",
])

const csvCache = new Map<string, Record<string, any>[]>()
let supabaseOffline = false

function parseCsv(text: string): Record<string, any>[] {
  const rows: string[][] = []
  let currentRow: string[] = []
  let currentVal = ""
  let inQuotes = false

  const len = text.length
  for (let i = 0; i < len; i++) {
    const ch = text[i]
    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < len && text[i + 1] === '"') {
          currentVal += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        currentVal += ch
      }
    } else if (ch === '"') {
      inQuotes = true
    } else if (ch === ",") {
      currentRow.push(currentVal)
      currentVal = ""
    } else if (ch === "\n") {
      currentRow.push(currentVal)
      if (currentRow.length > 1 || currentRow[0] !== "") {
        rows.push(currentRow)
      }
      currentRow = []
      currentVal = ""
    } else if (ch !== "\r") {
      currentVal += ch
    }
  }
  if (currentVal.length > 0 || currentRow.length > 0) {
    currentRow.push(currentVal)
    rows.push(currentRow)
  }

  if (rows.length < 2) return []

  const headers = rows[0].map((h) => h.trim())
  const parsed: Record<string, any>[] = []

  for (let r = 1; r < rows.length; r++) {
    const cols = rows[r]
    if (cols.length === 1 && cols[0] === "") continue
    const obj: Record<string, any> = {}
    for (let c = 0; c < headers.length; c++) {
      const key = headers[c]
      const raw = cols[c] !== undefined ? cols[c].trim() : ""
      if (raw === "") {
        obj[key] = null
      } else if (STRING_COLUMNS.has(key) || key.startsWith("kategori_")) {
        obj[key] = raw
      } else {
        const num = Number(raw)
        obj[key] = Number.isNaN(num) ? raw : num
      }
    }
    parsed.push(obj)
  }
  return parsed
}

async function loadLocalCsv(table: string): Promise<Record<string, any>[]> {
  if (csvCache.has(table)) {
    return csvCache.get(table)!
  }
  const path = CSV_TABLE_MAP[table]
  if (!path) {
    throw new Error(`Tabel '${table}' tidak tersedia di Supabase maupun CSV lokal.`)
  }
  const res = await fetch(path)
  if (!res.ok) {
    throw new Error(`Gagal memuat CSV lokal (${path}): HTTP ${res.status}`)
  }
  const text = await res.text()
  const rows = parseCsv(text)
  csvCache.set(table, rows)
  return rows
}

type QueryResult =
  | { data: any[]; error: null }
  | { data: null; error: Error | { message: string } }

class ResilientQueryBuilder implements PromiseLike<QueryResult> {
  private table: string
  private columns = "*"
  private rangeBounds: [number, number] | null = null
  private limitCount: number | null = null

  constructor(table: string) {
    this.table = table
  }

  select(columns = "*") {
    this.columns = columns
    return this
  }

  range(from: number, to: number) {
    this.rangeBounds = [from, to]
    return this
  }

  limit(count: number) {
    this.limitCount = count
    return this
  }

  private async execute(): Promise<QueryResult> {
    if (rawSupabase && !supabaseOffline) {
      try {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 2500)
        try {
          let query: any = rawSupabase.from(this.table).select(this.columns)
          if (this.rangeBounds) {
            query = query.range(this.rangeBounds[0], this.rangeBounds[1])
          }
          if (this.limitCount !== null) {
            query = query.limit(this.limitCount)
          }
          if (typeof query.abortSignal === "function") {
            query = query.abortSignal(controller.signal)
          }
          const res = await query
          clearTimeout(timer)
          if (!res.error && Array.isArray(res.data) && res.data.length > 0) {
            return { data: res.data, error: null }
          }
          // Fall back if remote returned error or empty
          if (res.error) {
            supabaseOffline = true
          }
        } catch {
          clearTimeout(timer)
          supabaseOffline = true
        }
      } catch {
        supabaseOffline = true
      }
    }

    try {
      const allRows = await loadLocalCsv(this.table)
      let sliced = allRows
      if (this.rangeBounds) {
        sliced = allRows.slice(this.rangeBounds[0], this.rangeBounds[1] + 1)
      } else if (this.limitCount !== null) {
        sliced = allRows.slice(0, this.limitCount)
      }
      return { data: sliced, error: null }
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err : new Error(String(err)),
      }
    }
  }

  then<TResult1 = QueryResult, TResult2 = never>(
    onfulfilled?: ((value: QueryResult) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return this.execute().then(onfulfilled, onrejected)
  }
}

export const supabase = {
  from(table: string) {
    return new ResilientQueryBuilder(table)
  },
}
