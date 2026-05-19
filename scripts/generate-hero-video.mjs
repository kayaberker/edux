import { GoogleGenAI } from '@google/genai'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const API_KEY = process.env.GEMINI_API_KEY
if (!API_KEY) { console.error('GEMINI_API_KEY ortam değişkeni eksik'); process.exit(1) }

const OUT_PATH = path.join(__dirname, '..', 'public', 'generated', 'hero-video.mp4')

const PROMPT =
  'Cinematic opening sequence for a premium tech academy. ' +
  'Deep dark navy environment with glowing holographic displays showing neural network visualizations, ' +
  'floating code particles in electric blue and teal, volumetric light rays. ' +
  'Camera begins with a slow dramatic push-in through a dark corridor of light, ' +
  'revealing a vast futuristic learning hall with floating data orbs and pulsing grid lines on the floor. ' +
  'Subtle particle effects, lens flares, cinematic depth of field. ' +
  'Color palette: deep navy #0b0e1a, electric blue #a4c9ff, teal #40efb7. ' +
  'Epic, aspirational, premium aesthetic. No people, no text, no logos, no watermarks. ' +
  'Smooth continuous camera movement, 8 seconds.'

async function main() {
  console.log('Starting Gemini Veo 2 video generation...')

  const ai = new GoogleGenAI({ apiKey: API_KEY })

  let operation = await ai.models.generateVideos({
    model: 'veo-2.0-generate-001',
    prompt: PROMPT,
    config: {
      numberOfVideos: 1,
      durationSeconds: 8,
      aspectRatio: '16:9',
    },
  })

  console.log('Operation started:', operation.name)
  console.log('Polling every 10 seconds...')

  while (!operation.done) {
    await new Promise((r) => setTimeout(r, 10000))
    operation = await ai.operations.getVideosOperation({ operation })
    process.stdout.write('.')
  }

  console.log('\nGeneration complete!')

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri
  if (!videoUri) {
    console.error('No video URI found in response:', JSON.stringify(operation.response, null, 2))
    process.exit(1)
  }

  console.log('Downloading video from:', videoUri)
  const dlRes = await fetch(`${videoUri}&key=${API_KEY}`)
  if (!dlRes.ok) {
    console.error('Download failed:', dlRes.status, await dlRes.text())
    process.exit(1)
  }

  const buffer = Buffer.from(await dlRes.arrayBuffer())
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true })
  fs.writeFileSync(OUT_PATH, buffer)

  console.log(`Video saved to: ${OUT_PATH} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`)
}

main().catch((e) => { console.error(e); process.exit(1) })
