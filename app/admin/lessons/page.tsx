import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { LessonForm } from './lesson-form'
import { LessonActions } from './lesson-actions'

export default async function AdminLessonsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>
}) {
  const { q = '', page = '1' } = await searchParams
  const pageNum = Math.max(1, parseInt(page))
  const limit = 10
  const skip = (pageNum - 1) * limit

  const [courses, lessons, total] = await Promise.all([
    prisma.course.findMany({ select: { id: true, title: true }, orderBy: { title: 'asc' } }),
    prisma.lesson.findMany({
      where: q ? { OR: [
        { title: { contains: q, mode: 'insensitive' } },
        { course: { title: { contains: q, mode: 'insensitive' } } },
      ]} : {},
      skip, take: limit,
      orderBy: [{ courseId: 'asc' }, { orderNo: 'asc' }],
      include: { course: { select: { title: true } } },
    }),
    prisma.lesson.count(),
  ])

  const coursesData = courses.map((c) => ({ id: c.id.toString(), title: c.title }))

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// DERS YÖNETİMİ</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Dersler</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <div className="cyber-section-title">Yeni Ders</div>
          <LessonForm courses={coursesData} />
        </div>
        <div className="lg:col-span-2">
          <div className="cyber-section-title">Tüm Dersler ({total})</div>
          <Card>
            <Table>
              <thead><tr>
                <Th>#</Th><Th>Kurs</Th><Th>Başlık</Th><Th>Video</Th><Th>İşlem</Th>
              </tr></thead>
              <tbody>
                {lessons.map((lesson) => (
                  <tr key={lesson.id.toString()}>
                    <Td className="font-mono text-xs text-cyber-muted">{lesson.orderNo}</Td>
                    <Td className="font-mono text-xs text-cyber-muted">{lesson.course.title}</Td>
                    <Td className="font-mono text-xs text-cyber-text">{lesson.title}</Td>
                    <Td>
                      <a href={lesson.videoUrl} target="_blank"
                         className="font-mono text-[10px] text-cyber-blue hover:text-cyber-green transition-colors uppercase tracking-widest">
                        Vimeo
                      </a>
                    </Td>
                    <Td><LessonActions id={lesson.id.toString()} /></Td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="flex justify-between items-center mt-4 font-mono text-[10px] text-cyber-muted">
              <span>Toplam: {total} ders</span>
              <span>Sayfa {pageNum} / {Math.ceil(total / limit) || 1}</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
