import OpenAI from 'openai'
import { prisma } from '@/backend/db'
import fs from 'fs'
import path from 'path'

let _openai: OpenAI | null = null

export function getOpenAI(): OpenAI {
  if (!_openai) {
    _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  }
  return _openai
}

export function chunkText(text: string, chunkSize = 1200): string[] {
  const chunks: string[] = []
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.slice(i, i + chunkSize))
  }
  return chunks
}

export async function buildCourseContext(courseId: bigint): Promise<string> {
  const lessons = await prisma.lesson.findMany({
    where: { courseId },
    orderBy: { orderNo: 'asc' },
    select: { title: true, transcript: true, orderNo: true },
  })

  let context = lessons
    .map((l) => `[Ders ${l.orderNo}: ${l.title}]\n${l.transcript || '(transcript yok)'}`)
    .join('\n\n')

  // uploads/course_X/ klasöründeki dosyaları tara
  const uploadDir = path.join(process.cwd(), 'uploads', `course_${courseId}`)
  if (fs.existsSync(uploadDir)) {
    const files = fs.readdirSync(uploadDir)
    for (const file of files) {
      const ext = path.extname(file).toLowerCase()
      const filePath = path.join(uploadDir, file)
      if (ext === '.txt' || ext === '.md') {
        try {
          const content = fs.readFileSync(filePath, 'utf-8').slice(0, 12000)
          context += `\n\n[Kaynak: ${file}]\n${content}`
        } catch {
          // dosya okunamazsa atla
        }
      }
    }
  }

  return context
}

export async function askMentor(courseId: bigint, question: string): Promise<string> {
  const openai = getOpenAI()
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'

  const rawContext = await buildCourseContext(courseId)
  const chunks = chunkText(rawContext, 1200)
  const contextText = chunks.slice(0, 6).join('\n')

  const response = await openai.chat.completions.create({
    model,
    temperature: 0.2,
    messages: [
      {
        role: 'system',
        content:
          'Sen EDU-X AI Mentor asistanisin. Sadece asagidaki kurs icerigi ile ilgili sorulari yanitle. Kurs disindaki sorulara nazikce kurs konusuna yonlendir.',
      },
      {
        role: 'system',
        content: `Kurs Icerigi:\n${contextText}`,
      },
      { role: 'user', content: question },
    ],
  })

  return response.choices[0]?.message?.content || 'Yanit alinamadi.'
}

export async function askSupport(question: string): Promise<string> {
  const openai = getOpenAI()
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'

  const response = await openai.chat.completions.create({
    model,
    temperature: 0.3,
    messages: [
      {
        role: 'system',
        content:
          'Sen EDU-X musteri hizmetleri asistanisin. Kibarca, kisa ve net yanit ver. Bilmedigin konularda destek ekibine yonlendir.',
      },
      { role: 'user', content: question },
    ],
  })

  return response.choices[0]?.message?.content || 'Yanit alinamadi.'
}

export async function canAccessCourse(userId: bigint, courseId: bigint): Promise<boolean> {
  const enrollment = await prisma.courseEnrollment.findFirst({
    where: { userId, courseId, accessStatus: 'ACTIVE' },
    select: { id: true },
  })
  return enrollment !== null
}
