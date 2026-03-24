import Link from 'next/link'

const VR_PROJECTS = [
  {
    title: 'VR Showroom',
    desc: 'Immersive 3D ürün vitrin deneyimi. WebXR ve Three.js ile geliştirildi.',
    download: 'vr-showroom-demo',
    color: 'text-cyber-pink',
    border: 'border-cyber-pink/20 hover:border-cyber-pink/50',
  },
  {
    title: 'VR Training Sim',
    desc: 'Kurumsal eğitim simülasyonu. Unity XR ile çok kullanıcılı ortam.',
    download: 'vr-training-sim',
    color: 'text-cyber-blue',
    border: 'border-cyber-blue/20 hover:border-cyber-blue/50',
  },
  {
    title: 'VR Architecture',
    desc: 'Mimari görselleştirme ve tur. Unreal Engine 5 ile fotorealistik render.',
    download: 'vr-architecture-tour',
    color: 'text-cyber-green',
    border: 'border-cyber-green/20 hover:border-cyber-green/50',
  },
]

export default function VrGalleryPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-10">
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// VR GALERİ</div>
        <h1 className="text-2xl font-mono font-bold text-cyber-text mb-2">VR Proje Galerisi</h1>
        <p className="font-mono text-xs text-cyber-muted">Öğrencilerimizin geliştirdiği VR projeleri keşfet.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {VR_PROJECTS.map((project) => (
          <div key={project.title} className={`cyber-card p-5 flex flex-col transition-colors ${project.border}`}>
            {/* Placeholder */}
            <div className="aspect-video bg-cyber-card-2 border border-cyber-border rounded-cyber mb-4 flex items-center justify-center">
              <span className={`font-mono text-3xl ${project.color} opacity-50`}>VR</span>
            </div>
            <h2 className={`font-mono text-sm font-bold mb-2 ${project.color}`}>{project.title}</h2>
            <p className="font-mono text-[10px] text-cyber-muted flex-1 mb-4 leading-relaxed">{project.desc}</p>
            <Link
              href={`/api/downloads?course_id=1&file=${project.download}.zip`}
              className="font-mono text-[10px] text-cyber-blue hover:text-cyber-green uppercase tracking-widest transition-colors"
            >
              Demo İndir →
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
