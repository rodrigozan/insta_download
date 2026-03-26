import { Clock, Loader2, CheckCircle2, XCircle } from 'lucide-react'

const statusConfig = {
  pending: {
    label: 'Aguardando',
    icon: Clock,
    className: 'status-pending',
  },
  downloading: {
    label: 'Baixando',
    icon: Loader2,
    className: 'status-downloading',
    spin: true,
  },
  completed: {
    label: 'Concluído',
    icon: CheckCircle2,
    className: 'status-completed',
  },
  failed: {
    label: 'Falhou',
    icon: XCircle,
    className: 'status-failed',
  },
}

export function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.pending
  const Icon = config.icon

  return (
    <span className={config.className}>
      <Icon className={`w-3 h-3 ${config.spin ? 'animate-spin' : ''}`} />
      {config.label}
    </span>
  )
}
