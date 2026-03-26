import { useState, useEffect, useCallback, useRef } from 'react'
import { downloadsApi } from '../services/api'
import toast from 'react-hot-toast'

export function useDownloads() {
  const [downloads, setDownloads] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const pollingRef = useRef(null)

  const fetchDownloads = useCallback(async () => {
    try {
      const data = await downloadsApi.list({ limit: 50 })
      setDownloads(data.items)
      setTotal(data.total)
    } catch (err) {
      console.error('Erro ao buscar downloads:', err)
    }
  }, [])

  const startPolling = useCallback(() => {
    if (pollingRef.current) return
    pollingRef.current = setInterval(async () => {
      const data = await downloadsApi.list({ limit: 50 }).catch(() => null)
      if (!data) return
      setDownloads(data.items)
      setTotal(data.total)

      const hasPending = data.items.some(
        (d) => d.status === 'pending' || d.status === 'downloading'
      )
      if (!hasPending) {
        clearInterval(pollingRef.current)
        pollingRef.current = null
      }
    }, 2000)
  }, [])

  useEffect(() => {
    setLoading(true)
    fetchDownloads().finally(() => setLoading(false))
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current)
    }
  }, [fetchDownloads])

  const submitDownload = useCallback(async (url) => {
    setSubmitting(true)
    try {
      const newDownload = await downloadsApi.create(url)
      setDownloads((prev) => [newDownload, ...prev])
      setTotal((t) => t + 1)
      toast.success('Download iniciado!')
      startPolling()
      return newDownload
    } catch (err) {
      const msg = err.response?.data?.detail || 'Erro ao iniciar download'
      toast.error(msg)
      throw err
    } finally {
      setSubmitting(false)
    }
  }, [startPolling])

  const removeDownload = useCallback(async (id) => {
    try {
      await downloadsApi.delete(id)
      setDownloads((prev) => prev.filter((d) => d.id !== id))
      setTotal((t) => t - 1)
      toast.success('Download removido')
    } catch {
      toast.error('Erro ao remover download')
    }
  }, [])

  return {
    downloads,
    total,
    loading,
    submitting,
    submitDownload,
    removeDownload,
    refetch: fetchDownloads,
  }
}
