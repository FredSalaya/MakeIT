import type { APIRoute } from 'astro'
import { supabase } from '../../lib/supabase'

const BASE_SELECT = `
  id,
  title,
  autor,
  tone_id:tone_id( tone ),
  tipos:type_id ( nombre ),
  categorias:categoria_id ( nombre ),
  cantos_temas (
    tema_id,
    temas ( nombre )
  )
`

export const GET: APIRoute = async ({ url }) => {
  const q       = url.searchParams.get('q')?.trim()        ?? ''
  const typeId  = url.searchParams.get('type')?.trim()     ?? ''
  const themeId = url.searchParams.get('themeId')?.trim()  ?? ''

  let query = supabase
    .from('cantos')
    .select(BASE_SELECT)
    .order('title', { ascending: true })
    .limit(200)

  /* ---- filtros dinámicos ---- */
  if (q)       query = query.or(
                 `title.ilike.%${q}%,` +
                 `body.ilike.%${q}%,`  +
                 `history.ilike.%${q}%`
               )
  if (typeId)  query = query.eq('type_id', typeId)
  if (themeId) query = query.eq('cantos_temas.tema_id', themeId)

  const { data, error } = await query
  if (error) return new Response(error.message, { status: 500 })

  const songs = (data ?? []).map((row: any) => ({
    id:       row.id,
    title:    row.title,
    author:   row.autor,
    tone:     row.tone_id?.tone     ?? '–',
    type:     row.tipos?.nombre     ?? '–',
    category: row.categorias?.nombre ? [row.categorias.nombre] : [],
    themes:   (row.cantos_temas ?? [])
                .map((ct: any) => ct.temas?.nombre)
                .filter(Boolean),
    liked:    false
  }))

  return new Response(JSON.stringify(songs), {
    headers: { 'Content-Type': 'application/json' }
  })
}


 

