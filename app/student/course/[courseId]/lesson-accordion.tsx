'use client'

import { useState } from 'react'
import { LessonProgress } from './lesson-progress'

type LessonAccordionProps = {
  lesson: {
    id: string
    orderNo: number
    title: string
    videoUrl: string
  }
  courseId: string
  initialCompleted: boolean
  defaultOpen: boolean
}

export function LessonAccordion({
  lesson,
  courseId,
  initialCompleted,
  defaultOpen,
}: LessonAccordionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const [completed, setCompleted] = useState(initialCompleted)

  return (
    <div className={`cyber-card overflow-hidden transition-all duration-200 ${completed ? 'opacity-80' : ''}`}>
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Tamamlanma ikonu */}
          <span
            className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold transition-colors ${
              completed
                ? 'bg-[#40efb7]/15 border-[#40efb7] text-[#40efb7]'
                : 'border-[#414751] text-transparent'
            }`}
          >
            ✓
          </span>
          <div className="min-w-0">
            <span className="font-mono text-[10px] text-[#8b919d] mr-2">Ders {lesson.orderNo}</span>
            <span
              className={`font-mono text-sm ${
                completed ? 'text-[#8b919d]' : 'text-[#dee1fa]'
              }`}
            >
              {lesson.title}
            </span>
          </div>
        </div>
        {/* Chevron */}
        <span
          className={`shrink-0 ml-3 text-[#8b919d] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        >
          ▾
        </span>
      </button>

      {/* Body — smooth height animation */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? '800px' : '0px' }}
      >
        <div className="px-5 pb-5 space-y-3">
          {/* Video */}
          {lesson.videoUrl ? (
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                src={lesson.videoUrl}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="aspect-video rounded-lg bg-[#1a1d23] flex items-center justify-center">
              <span className="font-mono text-xs text-[#8b919d]">Video bulunamadı</span>
            </div>
          )}

          {/* Alt satır: kaynak indir + tamamla butonu */}
          <div className="flex items-center justify-between">
            <a
              href={`/api/downloads?course_id=${courseId}&file=ders${lesson.orderNo}.pdf`}
              className="font-mono text-[10px] text-[#a4c9ff] hover:text-[#40efb7] uppercase tracking-widest transition-colors"
            >
              Ders Kaynağı İndir
            </a>
            <LessonProgress
              lessonId={lesson.id}
              initialCompleted={completed}
              onToggle={setCompleted}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
