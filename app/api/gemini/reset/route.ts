// SiDesa/app/api/gemini/reset/route.ts
import { NextResponse } from "next/server"

export async function POST() {
  return NextResponse.json({ message: "Stateless session reset." })
}
