import { Trash2, Download, ExternalLink, AlertCircle } from 'lucide-react'
import { StatusBadge } from './StatusBadge'
import { MediaTypeBadge } from './MediaTypeBadge'
import { downloadsApi } from '../services/api'

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateStr))
}

function truncate(str, max = 80) {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '...' : str
}

export function DownloadCard({ download, onDelete }) {
  const isCompleted = download.status === 'completed'
  const isFailed = download.status === 'failed'
  const isActive = download.status === 'pending' || download.status === 'downloading'

  const thumbnailUrl = download.thumbnail_path
    ? `/downloads/${download.shortcode}/${download.thumbnail_path.split('/').pop()}`
    : null

  return (
    <div className={`card p-4 transition-all duration-300 ${isActive ? 'border-blue-500/30 animate-pulse-slow' : ''}`}>
      <div className="flex gap-4">
        {/* Thumbnail */}
        <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-gray-800 flex items-center justify-center">
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt="Thumbnail"
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none' }}
            />
          ) : (
            <span className="text-2xl">
              {download.media_type === 'reel' ? '🎬' : download.media_type === 'carousel' ? '🖼️' : '📷'}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={download.status} />
              <MediaTypeBadge type={download.media_type} />
              {download.username && (
                <span className="text-xs text-gray-400">@{download.username}</span>
              )}
            </div>
            <span className="text-xs text-gray-600 whitespace-nowrap flex-shrink-0">
              {formatDate(download.created_at)}
            </span>
          </div>

          {download.title && (
            <p className="text-sm text-gray-300 mb-1 leading-relaxed">
              {truncate(download.title)}
            </p>
          )}

          <p className="text-xs text-gray-600 truncate">
            {download.url}
          </p>

          {isFailed && download.error_message && (
            <div className="mt-2 flex items-start gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-red-400">{truncate(download.error_message, 120)}</p>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-gray-800">
        <a
          href={download.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-all"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Ver original
        </a>

        {isCompleted && (
          <a
            href={downloadsApi.getFileUrl(download.id)}
            download={download.filename}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-green-400 hover:text-green-300 hover:bg-green-500/10 border border-green-500/30 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            Baixar arquivo
          </a>
        )}

        <button
          onClick={() => onDelete(download.id)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Remover
        </button>
      </div>
    </div>
  )
}
