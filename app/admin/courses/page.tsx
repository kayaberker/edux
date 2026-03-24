import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import { serialize } from '@/backend/lib/bigint'
import { CourseForm } from './course-form'
import { CourseActions } from './course-actions'

export default async function AdminCoursesPage() {
  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: { select: { lessons: true, enrollments: true } },
    },
  })

  type SerializedCourse = {
    id: string
    title: string
    description: string | null
    category: string
    price: string
    slug: string
    level: string | null
    maxStudents: number | null
    duration: number | null
    isPublished: boolean
    _count: { lessons: number; enrollments: number }
  }

  const serialized = serialize(courses) as unknown as SerializedCourse[]

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">
          // KURS YÖNETİMİ
        </div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Kurslar</h1>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Form */}
        <div>
          <div className="cyber-section-title">Yeni Kurs</div>
          <CourseForm />
        </div>

        {/* Table */}
        <div className="xl:col-span-2">
          <div className="cyber-section-title">
            Tüm Kurslar ({courses.length})
          </div>
          <Card className="p-0">
            <Table>
              <thead>
                <tr>
                  <Th>Başlık</Th>
                  <Th>Kategori</Th>
                  <Th>Fiyat</Th>
                  <Th>Ders</Th>
                  <Th>Kayıt</Th>
                  <Th>Durum</Th>
                  <Th>İşlem</Th>
                </tr>
              </thead>
              <tbody>
                {serialized.map(c => (
                  <tr key={c.id}>
                    <Td className="font-mono text-xs max-w-[160px] truncate">{c.title}</Td>
                    <Td><Badge status={c.category} /></Td>
                    <Td className="font-mono text-xs text-cyber-green whitespace-nowrap">
                      {Number(c.price).toLocaleString('tr-TR')} ₺
                    </Td>
                    <Td className="font-mono text-xs text-cyber-muted text-center">{c._count.lessons}</Td>
                    <Td className="font-mono text-xs text-cyber-muted text-center">{c._count.enrollments}</Td>
                    <Td>
                      <Badge
                        status={c.isPublished ? 'ACTIVE' : 'PAUSED'}
                        label={c.isPublished ? 'Yayında' : 'Taslak'}
                      />
                    </Td>
                    <Td>
                      <CourseActions
                        id={c.id}
                        isPublished={c.isPublished}
                        course={c}
                      />
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
            {courses.length === 0 && (
              <p className="font-mono text-xs text-cyber-muted text-center py-8">
                Henüz kurs yok.
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
