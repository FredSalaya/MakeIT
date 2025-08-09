/** @jsxImportSource react */
import { useState, useEffect } from 'react'

export default function SongList({ filters }) {
  const [songs,   setSongs]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch('/api/songs' + (filters ? `?${filters.trim()}` : ''))
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then(data => { setSongs(data); setLoading(false) })
      .catch(err => { console.error(err); setError(err); setLoading(false) })
  }, [filters])

  if (loading) return <p className="p-6">Cargando canciones…</p>
  if (error)   return <p className="p-6 text-red-600">Error: {error.message}</p>
  if (!songs.length) return <p className="p-6">No hay canciones aún.</p>

  return (
    <div className="overflow-x-auto">
      <div className="min-w-full bg-white shadow rounded-lg">
        <HeaderRow/>
        <div className="divide-y divide-gray-200">
          {songs.map(song => <SongRow key={song.id} song={song} />)}
        </div>
      </div>
    </div>
  )
}

/* ---------- sub-componentes ---------- */

const HeaderRow = () => (
  <div className="grid grid-cols-5 items-center gap-4 bg-gray-100 px-6 py-3 text-sm font-medium text-gray-600">
    <div className="col-span-2">Título / Autor</div>
    <div>Tono / Tipo</div>
    <div>Categorías</div>
    <div className="text-right">Acciones</div>
  </div>
)

const SongRow = ({ song }) => (
  <div className="grid grid-cols-5 items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
    {/* col-1 */}
    <div className="col-span-2">
      <p className="font-semibold truncate">{song.title}</p>
      <p className="text-sm text-gray-500 truncate">{song.author}</p>
    </div>

    {/* col-2 */}
    <div className="space-y-1 text-sm">
      <p>Tono: <span className="font-medium">{song.tone}</span></p>
      <p>Tipo: <span className="font-medium">{song.type}</span></p>
    </div>

    {/* col-3 */}
    <div className="flex flex-wrap gap-2">
      {[...(song.category ?? []), ...(song.themes ?? [])]
        .map((cat, i) => (
          <span
            key={`${song.id}-${cat}-${i}`}               /* evita duplicados */
            className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full"
          >
            {cat}
          </span>
        ))}
    </div>

    {/* col-4 */}
    <div className="flex justify-end space-x-4 text-gray-400">
      <button aria-label="Play">▶</button>
      <button aria-label="Like">❤</button>
    </div>
  </div>
)
