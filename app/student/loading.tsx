export default function StudentLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-6 w-48 bg-cyber-border/40 rounded" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="cyber-card h-20 bg-cyber-bg-2/60" />
        ))}
      </div>
      <div className="cyber-card h-40 bg-cyber-bg-2/60" />
      <div className="cyber-card h-32 bg-cyber-bg-2/60" />
    </div>
  )
}
