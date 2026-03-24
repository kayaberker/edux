type StatColor = 'green' | 'blue' | 'yellow' | 'pink'

const colors: Record<StatColor, string> = {
  green:  'text-cyber-green  border-cyber-green/20  bg-cyber-green/5',
  blue:   'text-cyber-blue   border-cyber-blue/20   bg-cyber-blue/5',
  yellow: 'text-cyber-yellow border-cyber-yellow/20 bg-cyber-yellow/5',
  pink:   'text-cyber-pink   border-cyber-pink/20   bg-cyber-pink/5',
}

export function StatCard({
  label,
  value,
  color = 'green',
  suffix,
}: {
  label: string
  value: number | string
  color?: StatColor
  suffix?: string
}) {
  return (
    <div className={`border rounded-cyber p-4 ${colors[color]}`}>
      <div className="cyber-stat-value">
        {value}
        {suffix && <span className="text-lg ml-1">{suffix}</span>}
      </div>
      <div className="cyber-stat-label">{label}</div>
    </div>
  )
}
