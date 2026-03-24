'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/frontend/components/ui/button'
import { Modal } from '@/frontend/components/ui/modal'
import { CourseForm } from './course-form'

interface CourseActionsProps {
  id: string
  isPublished: boolean
  course: {
    id: string
    title: string
    description?: string | null
    category: string
    price: string
    slug: string
    level?: string | null
    maxStudents?: number | null
    duration?: number | null
    isPublished: boolean
  }
}

export function CourseActions({ id, isPublished, course }: CourseActionsProps) {
  const router       = useRouter()
  const [editOpen,   setEditOpen]   = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading,    setLoading]    = useState(false)

  async function togglePublish() {
    setLoading(true)
    await fetch(`/api/admin/courses/${id}`, {
      method:  'PUT',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ isPublished: !isPublished }),
    })
    setLoading(false)
    router.refresh()
  }

  async function deleteCourse() {
    setLoading(true)
    await fetch(`/api/admin/courses/${id}`, { method: 'DELETE' })
    setLoading(false)
    setDeleteOpen(false)
    router.refresh()
  }

  return (
    <>
      <div className="flex items-center gap-2 flex-wrap">
        <Button
          variant="secondary"
          size="sm"
          onClick={togglePublish}
          disabled={loading}
        >
          {isPublished ? 'TASLAK' : 'YAYINLA'}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setEditOpen(true)}>
          DÜZENLE
        </Button>
        <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>
          SİL
        </Button>
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="KURSU DÜZENLE">
        <CourseForm
          editCourse={course}
          onSuccess={() => setEditOpen(false)}
        />
      </Modal>

      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="KURSU SİL">
        <p className="font-mono text-xs text-cyber-muted mb-6">
          <span className="text-cyber-text">{course.title}</span> kalıcı olarak silinecek. Emin misin?
        </p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={deleteCourse} disabled={loading}>
            {loading ? 'SİLİNİYOR...' : 'EVET, SİL'}
          </Button>
          <Button variant="ghost" onClick={() => setDeleteOpen(false)}>
            İPTAL
          </Button>
        </div>
      </Modal>
    </>
  )
}
