import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { canAccessCourse } from '@/backend/modules/ai/ai.service'
import { redirect, notFound } from 'next/navigation'
import { LessonAccordion } from './lesson-accordion'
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

  const completedCount = completedSet.size
  const totalCount = course.lessons.length
  const progressPct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)
  const firstIncompleteIndex = course.lessons.findIndex(
    (l) => !completedSet.has(l.id.toString())
  )
  const defaultOpenIndex = firstIncompleteIndex === -1 ? 0 : firstIncompleteIndex

  return (
    <div className="space-y-6">
      {/* Kurs başlığı */}
      <div>
        <div className="font-mono text-[10px] text-[#8b919d] uppercase tracking-widest mb-1">
          {course.category}
        </div>
        <h1 className="text-xl font-mono font-bold text-[#dee1fa]">{course.title}</h1>
        {course.description && (
          <p className="font-mono text-xs text-[#8b919d] mt-1">{course.description}</p>
        )}
      </div>

      {/* İlerleme çubuğu */}
      <div>
        {progressPct === 100 ? (
          <p className="font-mono text-xs text-[#40efb7] font-bold">🎉 Kurs tamamlandı!</p>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-[#414751] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#40efb7] rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono text-[10px] text-[#8b919d] shrink-0 whitespace-nowrap">
              {completedCount} / {totalCount} ders — %{progressPct}
            </span>
          </div>
        )}
      </div>

      {/* Ders listesi */}
      <div className="space-y-3">
        {course.lessons.map((lesson, index) => (
          <LessonAccordion
            key={lesson.id.toString()}
            lesson={{
              id: lesson.id.toString(),
              orderNo: lesson.orderNo,
              title: lesson.title,
              videoUrl: lesson.videoUrl,
            }}
            courseId={courseId}
            initialCompleted={completedSet.has(lesson.id.toString())}
            defaultOpen={index === defaultOpenIndex}
          />
        ))}
      </div>

      <CourseMentorChat courseId={courseId} courseName={course.title} />
    </div>
  )
}
