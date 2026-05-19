import { GoogleGenAI } from '@google/genai'
import { prisma } from '@/backend/db'
import fs from 'fs'
import path from 'path'

export type ChatMessage = { role: 'user' | 'model'; text: string }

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

const MAX_CONTEXT_CHARS = 40_000

export async function askMentor(courseId: bigint, messages: ChatMessage[]): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!
  let context = await buildCourseContext(courseId)
  if (context.length > MAX_CONTEXT_CHARS) {
    context = context.slice(0, MAX_CONTEXT_CHARS) + '\n\n[Bağlam kesildi — token limiti]'
  }

  const systemInstruction =
    'Sen EDU-X AI Mentor asistanısın. Sadece aşağıdaki kurs içeriği ile ilgili soruları yanıtla. ' +
    'Kurs dışındaki sorulara nazikçe kurs konusuna yönlendir.\n\n' +
    'Kurs İçeriği:\n' + context

  const ai = new GoogleGenAI({ apiKey })
  const response = await ai.models.generateContent({
    model: 'gemini-1.5-flash',
    contents: messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    })),
    config: { systemInstruction },
  })
  return response.text ?? 'Yanıt alınamadı.'
}

export async function askSupport(question: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!
  const ai = new GoogleGenAI({ apiKey })
  const response = await ai.models.generateContent({
    model: 'gemini-1.5-flash',
    contents: [{ role: 'user', parts: [{ text: question }] }],
    config: {
      systemInstruction:
        'Sen EDU-X müşteri hizmetleri asistanısın. Kibarca, kısa ve net yanıt ver. Bilmediğin konularda destek ekibine yönlendir.',
    },
  })
  return response.text ?? 'Yanıt alınamadı.'
}

export async function canAccessCourse(userId: bigint, courseId: bigint): Promise<boolean> {
  const enrollment = await prisma.courseEnrollment.findFirst({
    where: { userId, courseId, accessStatus: 'ACTIVE' },
    select: { id: true },
  })
  return enrollment !== null
}
