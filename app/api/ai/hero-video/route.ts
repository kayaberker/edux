import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'
import fs from 'fs'
import path from 'path'

const VIDEO_PATH = path.join(process.cwd(), 'public', 'generated', 'hero-video.mp4')
const VIDEO_PUBLIC_URL = '/generated/hero-video.mp4'

const PROMPT =
  'Cinematic futuristic academy interior with holographic displays showing AI neural networks, VR environments and code. ' +
  'Deep dark navy ambiance, glowing blue and teal accent lights, floating data particles. ' +
  'Students engage with holograms, premium educational technology aesthetic. ' +
  'Smooth cinematic camera drift, no text, no watermarks.'

export async function GET(req: NextRequest) {
  const op = req.nextUrl.searchParams.get('op')

  // No operation → check if cached video already exists
  if (!op) {
    if (fs.existsSync(VIDEO_PATH)) {
      return NextResponse.json({ status: 'ready', url: VIDEO_PUBLIC_URL })
    }
    return NextResponse.json({ status: 'idle' })
  }

  // Poll operation status
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json({ status: 'error', error: 'GEMINI_API_KEY not set' })
  }

  try {
    const ai = new GoogleGenAI({ apiKey })
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const operation: any = await (ai as any).operations.getVideosOperation({
      operation: { name: op },
    })

    if (!operation.done) {
      return NextResponse.json({ status: 'generating' })
    }

    const videoUri: string | undefined =
      operation.response?.generatedVideos?.[0]?.video?.uri
    if (!videoUri) {
      return NextResponse.json({ status: 'error', error: 'No video URI in response' })
    }

    // Download video bytes and cache to disk
    const dlRes = await fetch(`${videoUri}&key=${apiKey}`)
    if (!dlRes.ok) {
      return NextResponse.json({ status: 'error', error: `Download failed: ${dlRes.status}` })
    }
    const buffer = Buffer.from(await dlRes.arrayBuffer())
    fs.mkdirSync(path.dirname(VIDEO_PATH), { recursive: true })
    fs.writeFileSync(VIDEO_PATH, buffer)

    return NextResponse.json({ status: 'ready', url: VIDEO_PUBLIC_URL })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ status: 'error', error: msg })
  }
}

export async function POST() {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { status: 'error', error: 'GEMINI_API_KEY not set' },
      { status: 400 }
    )
  }

  // Return cached video if it already exists
  if (fs.existsSync(VIDEO_PATH)) {
    return NextResponse.json({ status: 'ready', url: VIDEO_PUBLIC_URL })
  }

  try {
    const ai = new GoogleGenAI({ apiKey })
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const operation: any = await (ai as any).models.generateVideos({
      model: 'veo-2.0-generate-001',
      prompt: PROMPT,
      config: {
        numberOfVideos: 1,
        durationSeconds: 8,
        aspectRatio: '16:9',
      },
    })

    return NextResponse.json({
      status: 'generating',
      operationName: operation.name,
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ status: 'error', error: msg }, { status: 500 })
  }
}
