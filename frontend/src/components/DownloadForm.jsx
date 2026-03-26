import { useState } from 'react'
import { Download, Instagram } from 'lucide-react'

export function DownloadForm({ onSubmit, submitting }) {
  const [url, setUrl] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmed = url.trim()
    if (!trimmed) return
    await onSubmit(trimmed)
    setUrl('')
  }

  const isInstagramUrl = (val) =>
    val.includes('instagram.com/p/') ||
    val.includes('instagram.com/reel/') ||
    val.includes('instagram.com/tv/')

  const isValid = url.trim() && isInstagramUrl(url.trim())

  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl instagram-gradient flex items-center justify-center">
          <Instagram className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Novo Download</h2>
          <p className="text-sm text-gray-400">Cole o link do Instagram abaixo</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://www.instagram.com/p/ABC123..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
          disabled={submitting}
        />
        <button
          type="submit"
          disabled={submitting || !isValid}
          className="btn-primary flex items-center gap-2 whitespace-nowrap"
        >
          {submitting ? (
            <>
              <span className="spinner w-4 h-4 inline-block" />
              <span>Enviando...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Baixar</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-500">
        <span className="bg-gray-800 px-3 py-1 rounded-full">📷 Posts</span>
        <span className="bg-gray-800 px-3 py-1 rounded-full">🖼️ Carrosséis</span>
        <span className="bg-gray-800 px-3 py-1 rounded-full">🎬 Reels</span>
      </div>
    </div>
  )
}
