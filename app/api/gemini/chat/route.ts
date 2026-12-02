// SiDesa/app/api/gemini/chat/route.ts
import { GoogleGenerativeAI } from "@google/generative-ai"
import { NextResponse } from "next/server"

interface ClientHistoryItem {
  role: "user" | "model"
  text: string
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Konfigurasi GEMINI_API_KEY belum tersedia di server. Silakan hubungi administrator.",
        },
        { status: 503 }
      )
    }

    const body = await req.json()
    const { prompt, history = [] } = body as {
      prompt?: unknown
      history?: unknown
    }

    if (typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { error: "Prompt tidak boleh kosong." },
        { status: 400 }
      )
    }

    if (prompt.length > 16000) {
      return NextResponse.json(
        { error: "Prompt terlalu panjang (maksimal 16.000 karakter)." },
        { status: 400 }
      )
    }

    const normalizedHistory = Array.isArray(history)
      ? history
          .filter(
            (item): item is ClientHistoryItem =>
              Boolean(item) &&
              typeof item === "object" &&
              (item.role === "user" || item.role === "model") &&
              typeof item.text === "string" &&
              item.text.trim().length > 0
          )
          .slice(-12)
          .map((item) => ({
            role: item.role,
            parts: [{ text: item.text.slice(0, 4000) }],
          }))
      : []

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })
    const chat = model.startChat({ history: normalizedHistory })

    const result = await chat.sendMessage(prompt)
    const response = await result.response
    const text = response.text()

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("Error calling Gemini API:", error)
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memanggil model AI." },
      { status: 500 }
    )
  }
}
