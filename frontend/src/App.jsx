import { useState, useMemo } from 'react'
import { Instagram, RefreshCw } from 'lucide-react'
import { DownloadForm } from './components/DownloadForm'
import { DownloadCard } from './components/DownloadCard'
import { StatsBar } from './components/StatsBar'
import { FilterBar } from './components/FilterBar'
import { EmptyState } from './components/EmptyState'
import { useDownloads } from './hooks/useDownloads'

export default function App() {
  const [filter, setFilter] = useState('')
  const { downloads, loading, submitting, submitDownload, removeDownload, refetch } = useDownloads()

  const filtered = useMemo(() => {
    if (!filter) return downloads
    return downloads.filter((d) => d.status === filter)
  }, [downloads, filter])

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl instagram-gradient flex items-center justify-center">
              <Instagram className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-white text-lg leading-none">
                Insta<span className="instagram-gradient-text">Download</span>
              </h1>
              <p className="text-xs text-gray-500 leading-none mt-0.5">
                Posts · Carrosséis · Reels
              </p>
            </div>
          </div>

          <button
            onClick={refetch}
            disabled={loading}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-all"
            title="Atualizar lista"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Form */}
        <DownloadForm onSubmit={submitDownload} submitting={submitting} />

        {/* Stats */}
        {downloads.length > 0 && <StatsBar downloads={downloads} />}

        {/* List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
              Histórico
            </h2>
            {downloads.length > 0 && (
              <span className="text-xs text-gray-600">
                {filtered.length} de {downloads.length}
              </span>
            )}
          </div>

          {downloads.length > 0 && (
            <FilterBar current={filter} onChange={setFilter} />
          )}

          {loading && downloads.length === 0 ? (
            <div className="card py-12 flex items-center justify-center">
              <span className="spinner w-8 h-8" />
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState filtered={!!filter && downloads.length > 0} />
          ) : (
            <div className="space-y-3">
              {filtered.map((download) => (
                <DownloadCard
                  key={download.id}
                  download={download}
                  onDelete={removeDownload}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="text-center py-8 text-xs text-gray-700">
        InstaDownload · Use com responsabilidade e respeite os direitos autorais
      </footer>
    </div>
  )
}
