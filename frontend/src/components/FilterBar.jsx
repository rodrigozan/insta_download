const filters = [
  { value: '', label: 'Todos' },
  { value: 'completed', label: '✅ Concluídos' },
  { value: 'downloading', label: '⏳ Baixando' },
  { value: 'pending', label: '🕐 Aguardando' },
  { value: 'failed', label: '❌ Com falha' },
]

export function FilterBar({ current, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            current === value
              ? 'bg-pink-600 text-white shadow-lg shadow-pink-500/20'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200 border border-gray-700'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
