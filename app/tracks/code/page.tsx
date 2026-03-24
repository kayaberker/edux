import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Elite Coding Lab — Senior Mühendis Seviyesine Geç',
  description: '8 aylık ileri yazılım mühendisliği programı. TypeScript, Go, PostgreSQL, Kubernetes, AWS. Distributed systems, microservices ve production-grade mimari.',
  openGraph: {
    title: 'Elite Coding Lab | EDU-X Academy',
    description: '8 ay · Orta/İleri · TypeScript, Go, Kubernetes. Senior mühendis gibi düşün, yaz, deploy et.',
  },
}

const modules = [
  { no: '01', title: 'TypeScript & Modern JavaScript Derinlemesine', desc: 'Type system, generics, decorators, advanced patterns. Runtime performans, bundle optimizasyonu.' },
  { no: '02', title: 'Backend Mimarisi & API Tasarımı', desc: 'REST, GraphQL, gRPC. Clean architecture, CQRS, event sourcing. Rate limiting, auth, API versioning.' },
  { no: '03', title: 'Distributed Systems & Microservices', desc: 'Service mesh, message queues (Kafka, RabbitMQ), distributed transactions, saga pattern.' },
  { no: '04', title: 'Veritabanı Mühendisliği', desc: 'PostgreSQL internals, indexing stratejileri, query planner, sharding, read replicas, connection pooling.' },
  { no: '05', title: 'DevOps, CI/CD & Cloud Infrastructure', desc: 'Docker, Kubernetes, Helm. GitHub Actions, ArgoCD. AWS/GCP servisler, infrastructure as code (Terraform).' },
  { no: '06', title: 'Performans Mühendisliği & Ölçeklendirme', desc: 'Load testing (k6, Locust), flame graph analizi, N+1 sorunu, caching stratejileri, CDN optimizasyonu.' },
  { no: '07', title: 'Güvenlik & Production Mükemmelliği', desc: 'OWASP Top 10, penetration testing temelleri, SRE prensipleri, on-call runbook hazırlama.' },
  { no: '08', title: 'Kapstone: Production-Grade Sistem', desc: 'Sıfırdan ölçeklenebilir bir platform inşa et. Code review, architecture review ve live deployment.' },
]

const tools = ['TypeScript', 'Next.js', 'Go', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'Terraform']

const outcomes = [
  'Senior Backend / Full-Stack mühendisi seviyesine geçebilirsin',
  'Tech lead pozisyonuna aday olabilirsin',
  'Kendi SaaS startup\'ını teknik olarak kurabilirsin',
  'Serbest danışman olarak premium proje alabilirsin',
]

export default function CodeTrackPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link href="/" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green transition-colors uppercase tracking-widest mb-8 inline-block">
        ← Ana Sayfa
      </Link>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 text-cyber-green border-cyber-green/50">CODE</span>
          <span className="font-mono text-[10px] text-cyber-muted border border-cyber-border/40 px-2 py-0.5">Orta / İleri</span>
          <span className="font-mono text-[10px] text-cyber-muted border border-cyber-border/40 px-2 py-0.5">8 Ay</span>
        </div>
        <h1 className="font-mono text-3xl font-bold text-cyber-green mb-2">Elite Coding Lab</h1>
        <p className="font-mono text-sm text-cyber-muted mb-1">Advanced Architecture & Production</p>
        <p className="font-mono text-sm text-cyber-green/70">Senior mühendis gibi düşün, yaz, deploy et.</p>
      </div>

      {/* Tools */}
      <div className="cyber-card mb-6">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-3">// TEKNOLOJİ STACK</div>
        <div className="flex flex-wrap gap-2">
          {tools.map(tool => (
            <span key={tool} className="font-mono text-[10px] text-cyber-muted bg-cyber-bg-2 border border-cyber-border/40 px-2 py-1 rounded">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Modules */}
      <div className="cyber-card mb-6">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-4">// MÜFREDAT</div>
        <div className="space-y-3">
          {modules.map(mod => (
            <div key={mod.no} className="flex gap-4 p-3 bg-cyber-bg-2/60 border border-cyber-border/20 rounded">
              <span className="font-mono text-xs font-bold shrink-0 text-cyber-green opacity-60">{mod.no}</span>
              <div>
                <div className="font-mono text-xs font-bold text-cyber-text mb-1">{mod.title}</div>
                <div className="font-mono text-[10px] text-cyber-muted leading-relaxed">{mod.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Outcomes */}
      <div className="cyber-card mb-8">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-3">// PROGRAM SONUNDA</div>
        <div className="space-y-2">
          {outcomes.map(o => (
            <div key={o} className="flex items-start gap-2">
              <span className="font-mono text-xs text-cyber-green shrink-0">→</span>
              <span className="font-mono text-xs text-cyber-muted">{o}</span>
            </div>
          ))}
        </div>
      </div>

      <Link href="/application/apply" className="cyber-btn inline-block px-8 py-3 text-sm">
        BAŞVURUYU BAŞLAT →
      </Link>
    </div>
  )
}
