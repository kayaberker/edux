import { prisma } from '@/backend/db'
import { ApplyForm } from './apply-form'

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>
}) {
  const { ref } = await searchParams

  const courses = await prisma.course.findMany({
    select: { id: true, title: true, category: true, price: true },
    where: { isPublished: true },
    orderBy: { category: 'asc' },
  })

  const coursesData = courses.map((c) => ({
    id: c.id.toString(),
    title: c.title,
    category: c.category,
    price: c.price.toString(),
  }))

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// BAŞVURU FORMU</div>
        <h1 className="text-2xl font-mono font-bold text-cyber-text mb-2">Başvuru Formu</h1>
        <p className="font-mono text-xs text-cyber-muted">İlgilendiğiniz kursu seçerek başvurunuzu tamamlayın.</p>
      </div>
      <ApplyForm courses={coursesData} defaultReferralCode={ref} />
    </div>
  )
}
