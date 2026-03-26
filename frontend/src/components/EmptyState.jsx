import { Download } from 'lucide-react'

export function EmptyState({ filtered }) {
  return (
    <div className="card py-16 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-2xl instagram-gradient flex items-center justify-center mb-4 opacity-60">
        <Download className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-300 mb-2">
        {filtered ? 'Nenhum resultado' : 'Sem downloads ainda'}
      </h3>
      <p className="text-sm text-gray-500 max-w-xs">
        {filtered
          ? 'Tente remover ou alterar o filtro aplicado.'
          : 'Cole um link do Instagram acima para começar a baixar posts, carrosséis ou reels.'}
      </p>
    </div>
  )
}
