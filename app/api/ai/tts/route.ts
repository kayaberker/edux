import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function POST(req: NextRequest) {
  const { text } = await req.json().catch(() => ({}))
  if (!text) return NextResponse.json({ error: 'text required' }, { status: 400 })

  try {
    const response = await openai.audio.speech.create({
      model: 'tts-1-hd',
      voice: 'onyx',   // deep, authoritative, android-like
      input: text,
      speed: 0.93,
      response_format: 'mp3',
    })

    const buffer = Buffer.from(await response.arrayBuffer())

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': buffer.length.toString(),
        'Cache-Control': 'public, max-age=3600',
      },
    })
  } catch (err) {
    console.error('[TTS]', err)
    return NextResponse.json({ error: 'tts_failed' }, { status: 500 })
  }
}
