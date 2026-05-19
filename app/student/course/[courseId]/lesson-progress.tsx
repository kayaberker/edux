'use client'

import { useState } from 'react'

interface LessonProgressProps {
  lessonId: string
  initialCompleted: boolean
  onToggle?: (completed: boolean) => void
}

export function LessonProgress({ lessonId, initialCompleted, onToggle }: LessonProgressProps) {
  const [completed, setCompleted] = useState(initialCompleted)
  const [loading, setLoading] = useState(false)

  async function toggle() {
    setLoading(true)
    const newVal = !completed

    const res = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: parseInt(lessonId), isCompleted: newVal }),
    })

    setLoading(false)
    if (res.ok) {
      setCompleted(newVal)
      onToggle?.(newVal)
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`text-xs px-3 py-1.5 rounded-lg border transition-colors disabled:opacity-50 ${
        completed
          ? 'bg-success-bg border-success-border text-success-text'
          : 'bg-card border-card-border text-text-muted hover:border-accent'
      }`}
    >
      {completed ? '✓ Tamamlandi' : 'Tamamla'}
    </button>
  )
}
