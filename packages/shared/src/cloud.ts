import { createClient } from '@supabase/supabase-js'

export type Entry = {
  id: string
  kind: 'photo' | 'letter'
  visibility: 'public' | 'members'
  title: string
  taken_on: string
  body: string
  object_path: string | null
}

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
export const cloud =
  url && key
    ? createClient(url, key, {
        auth: { detectSessionInUrl: false },
        global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) },
      })
    : null

export async function getContent(uid: string | null) {
  if (!cloud) return { entries: [], member: false }
  const [seat, content] = await Promise.all([
    uid ? cloud.from('household').select('seat').eq('user_id', uid).maybeSingle() : null,
    cloud
      .from('entries')
      .select('id,kind,visibility,title,taken_on,body,object_path')
      .order('taken_on')
      .order('id'),
  ])
  if (content.error || seat?.error) throw new Error('内容暂时无法加载')
  const member = Boolean(seat?.data)
  return { member, entries: (content.data as Entry[]).filter((e) => member || e.visibility === 'public') }
}
