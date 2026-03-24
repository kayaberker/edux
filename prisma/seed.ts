import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Admin kullanici
  const adminHash = await bcrypt.hash('Admin123!', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@edux.com' },
    update: {},
    create: {
      name: 'EDU-X Admin',
      email: 'admin@edux.com',
      passwordHash: adminHash,
      role: 'ADMIN',
    },
  })

  // Ogrenci kullanici
  const studentHash = await bcrypt.hash('Student123!', 12)
  const student = await prisma.user.upsert({
    where: { email: 'student@edux.com' },
    update: {},
    create: {
      name: 'Demo Ogrenci',
      email: 'student@edux.com',
      passwordHash: studentHash,
      role: 'STUDENT',
    },
  })

  // Kurslar
  const vrCourse = await prisma.course.upsert({
    where: { id: BigInt(1) },
    update: {},
    create: {
      title: 'VR Product Builder',
      slug: 'vr-product-builder',
      description: 'Immersive VR urun gelistirme: Unity, Unreal ve WebXR ile profesyonel VR deneyimleri olusturun.',
      category: 'VR',
      price: 75000,
    },
  })

  const aiCourse = await prisma.course.upsert({
    where: { id: BigInt(2) },
    update: {},
    create: {
      title: 'Applied AI Systems',
      slug: 'applied-ai-systems',
      description: 'Gercek dunyaya yonelik AI sistemleri: LLM entegrasyonu, otomasyon ve AI tabanli is cozumleri.',
      category: 'AI',
      price: 68000,
    },
  })

  const codeCourse = await prisma.course.upsert({
    where: { id: BigInt(3) },
    update: {},
    create: {
      title: 'Advanced Backend Coding',
      slug: 'advanced-backend-coding',
      description: 'Ileri seviye mimari: distributed systems, performance optimization ve production-grade kod.',
      category: 'CODE',
      price: 62000,
    },
  })

  // Dersler
  await prisma.lesson.upsert({
    where: { courseId_orderNo: { courseId: vrCourse.id, orderNo: 1 } },
    update: {},
    create: {
      courseId: vrCourse.id,
      title: 'VR Giris ve Kurulum',
      videoUrl: 'https://player.vimeo.com/video/76979871',
      orderNo: 1,
      transcript: 'VR gelistirme ortamina giris. Unity kurulumu, XR Interaction Toolkit ve temel VR konseptleri.',
    },
  })

  await prisma.lesson.upsert({
    where: { courseId_orderNo: { courseId: vrCourse.id, orderNo: 2 } },
    update: {},
    create: {
      courseId: vrCourse.id,
      title: 'VR Proje Mimarisi',
      videoUrl: 'https://player.vimeo.com/video/76979871',
      orderNo: 2,
      transcript: 'VR projesinde mimari kararlar: scene yonetimi, asset pipeline ve performans optimizasyonu.',
    },
  })

  await prisma.lesson.upsert({
    where: { courseId_orderNo: { courseId: aiCourse.id, orderNo: 1 } },
    update: {},
    create: {
      courseId: aiCourse.id,
      title: 'AI Temelleri',
      videoUrl: 'https://player.vimeo.com/video/76979871',
      orderNo: 1,
      transcript: 'Modern AI sistemlerine giris: LLM mimarisi, prompt engineering ve API entegrasyonu.',
    },
  })

  // Demo kayit (ogrenci → VR kursu)
  await prisma.courseEnrollment.upsert({
    where: { userId_courseId: { userId: student.id, courseId: vrCourse.id } },
    update: {},
    create: {
      userId: student.id,
      courseId: vrCourse.id,
      accessStatus: 'ACTIVE',
    },
  })

  console.log(`Admin: ${admin.email}`)
  console.log(`Student: ${student.email}`)
  console.log(`Courses: ${vrCourse.title}, ${aiCourse.title}, ${codeCourse.title}`)
  console.log('Seed completed.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
