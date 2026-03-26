const typeConfig = {
  post: { label: 'Post', emoji: '📷' },
  carousel: { label: 'Carrossel', emoji: '🖼️' },
  reel: { label: 'Reel', emoji: '🎬' },
  unknown: { label: 'Mídia', emoji: '📁' },
}

export function MediaTypeBadge({ type }) {
  const config = typeConfig[type] || typeConfig.unknown
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
      <span>{config.emoji}</span>
      <span>{config.label}</span>
    </span>
  )
}
