import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { canAccessCourse } from '@/backend/modules/ai/ai.service'
import { redirect, notFound } from 'next/navigation'
import { LessonProgress } from './lesson-progress'
import CourseMentorChat from './mentor-chat'

export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params
  const session = await auth()
  if (!session) redirect('/login')

  const userId = BigInt(session.user.id)
  const cId = BigInt(courseId)

  const hasAccess = await canAccessCourse(userId, cId)
  if (!hasAccess) {
    return (
      <div className="space-y-4 text-center py-16">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest">// ERİŞİM REDDEDİLDİ</div>
        <h1 className="text-xl font-mono font-bold text-cyber-red">Erişim İzni Yok</h1>
        <p className="font-mono text-xs text-cyber-muted">Bu kursa erişim hakkınız bulunmuyor.</p>
      </div>
    )
  }

  const course = await prisma.course.findUnique({
    where: { id: cId },
    include: {
      lessons: {
        orderBy: { orderNo: 'asc' },
      },
    },
  })

  if (!course) notFound()

  const progressRecords = await prisma.userProgress.findMany({
    where: {
      userId,
      lessonId: { in: course.lessons.map((l) => l.id) },
    },
  })

  const completedSet = new Set(
    progressRecords.filter((p) => p.isCompleted).map((p) => p.lessonId.toString())
  )

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest mb-1">{course.category}</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">{course.title}</h1>
        {course.description && (
          <p className="font-mono text-xs text-cyber-muted">{course.description}</p>
        )}
      </div>

      <div className="space-y-6">
        {course.lessons.map((lesson) => (
          <div
            key={lesson.id.toString()}
            className="cyber-card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="font-mono text-[10px] text-cyber-muted mr-2">Ders {lesson.orderNo}</span>
                <span className="font-mono text-sm text-cyber-text">{lesson.title}</span>
              </div>
              <LessonProgress
                lessonId={lesson.id.toString()}
                initialCompleted={completedSet.has(lesson.id.toString())}
              />
            </div>

            {/* Vimeo embed */}
            <div className="aspect-video rounded-lg overflow-hidden mb-3">
              <iframe
                src={lesson.videoUrl}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Kaynak indir linki */}
            <a
              href={`/api/downloads?course_id=${courseId}&file=ders${lesson.orderNo}.pdf`}
              className="font-mono text-[10px] text-cyber-blue hover:text-cyber-green uppercase tracking-widest transition-colors"
            >
              Ders Kaynagi Indir
            </a>
          </div>
        ))}
      </div>

      <CourseMentorChat courseId={courseId} courseName={course.title} />
    </div>
  )
}
