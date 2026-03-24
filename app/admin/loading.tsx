export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-6 w-48 bg-cyber-border/40 rounded" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="cyber-card h-24 bg-cyber-bg-2/60" />
        ))}
      </div>
      <div className="cyber-card h-64 bg-cyber-bg-2/60" />
    </div>
  )
}
