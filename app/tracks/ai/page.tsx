import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'AI Business Systems — LLM, RAG ve Otomasyon ile İş Süreçlerini Dönüştür',
  description: '5 aylık AI iş sistemleri programı. GPT-4o, LangChain, RAG mimarileri ve n8n otomasyon. Şirketler için AI çözümleri geliştir veya kendi ürününü kur.',
  openGraph: {
    title: 'AI Business Systems | EDU-X Academy',
    description: '5 ay · Başlangıç/Orta · LangChain, OpenAI, n8n. İş süreçlerini yapay zeka ile dönüştür.',
  },
}

const modules = [
  { no: '01', title: 'LLM Temelleri & Prompt Mühendisliği', desc: 'GPT-4o, Claude, Gemini API entegrasyonu. Chain-of-thought, few-shot, RAG için prompt stratejileri.' },
  { no: '02', title: 'RAG Mimarisi & Vektör Veritabanları', desc: 'Pinecone, Weaviate, pgvector ile semantic search. Embeddings, chunking stratejileri, retrieval optimizasyonu.' },
  { no: '03', title: 'AI Agent Geliştirme & Otomasyon', desc: 'LangChain Agents, Tool Use, function calling. n8n ile no-code otomasyon pipeline\'ları ve webhook entegrasyonları.' },
  { no: '04', title: 'İş Süreçleri İçin AI Uygulama Geliştirme', desc: 'CRM entegrasyonu, müşteri hizmetleri botu, döküman analizi, fatura otomasyonu. ROI hesaplama.' },
  { no: '05', title: 'AI Güvenliği, Etik & Compliance', desc: 'Hallucination azaltma teknikleri, GDPR uyumu, bias tespiti, enterprise AI governance frameworks.' },
  { no: '06', title: 'Kapstone: Kurumsal AI Çözümü Teslimi', desc: 'Gerçek bir iş problemi için end-to-end AI sistem tasarımı, geliştirme ve müşteri sunumu.' },
]

const tools = ['Python', 'LangChain', 'OpenAI API', 'Pinecone', 'n8n', 'FastAPI', 'PostgreSQL', 'Docker']

const outcomes = [
  'AI/ML mühendisi veya AI danışmanı olabilirsin',
  'Kendi SaaS AI ürününü kurabilirsin',
  'Şirketlere AI dönüşüm projesi satabilirsin',
  'No-code AI ajansı işletebilirsin',
]

export default function AITrackPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link href="/" className="font-mono text-[10px] text-cyber-muted hover:text-cyber-blue transition-colors uppercase tracking-widest mb-8 inline-block">
        ← Ana Sayfa
      </Link>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 text-cyber-blue border-cyber-blue/50">AI</span>
          <span className="font-mono text-[10px] text-cyber-muted border border-cyber-border/40 px-2 py-0.5">Başlangıç / Orta</span>
          <span className="font-mono text-[10px] text-cyber-muted border border-cyber-border/40 px-2 py-0.5">5 Ay</span>
        </div>
        <h1 className="font-mono text-3xl font-bold text-cyber-blue mb-2">AI Business Systems</h1>
        <p className="font-mono text-sm text-cyber-muted mb-1">Otomasyon & AI Entegrasyonu</p>
        <p className="font-mono text-sm text-cyber-blue/70">İş süreçlerini yapay zeka ile dönüştür.</p>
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
              <span className="font-mono text-xs font-bold shrink-0 text-cyber-blue opacity-60">{mod.no}</span>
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
              <span className="font-mono text-xs text-cyber-blue shrink-0">→</span>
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
