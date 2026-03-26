import { Download, CheckCircle2, XCircle, Loader2 } from 'lucide-react'

export function StatsBar({ downloads }) {
  const total = downloads.length
  const completed = downloads.filter((d) => d.status === 'completed').length
  const failed = downloads.filter((d) => d.status === 'failed').length
  const active = downloads.filter(
    (d) => d.status === 'pending' || d.status === 'downloading'
  ).length

  const stats = [
    { label: 'Total', value: total, icon: Download, color: 'text-gray-400' },
    { label: 'Concluídos', value: completed, icon: CheckCircle2, color: 'text-green-400' },
    { label: 'Em andamento', value: active, icon: Loader2, color: 'text-blue-400', spin: active > 0 },
    { label: 'Com falha', value: failed, icon: XCircle, color: 'text-red-400' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(({ label, value, icon: Icon, color, spin }) => (
        <div key={label} className="card p-4 flex items-center gap-3">
          <Icon className={`w-5 h-5 ${color} ${spin ? 'animate-spin' : ''}`} />
          <div>
            <div className={`text-xl font-bold ${color}`}>{value}</div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
