import type { CloudProjectListItem, CloudProjectPayload, CloudProjectRow } from '../types/cloud'
import { DEFAULT_EDITOR_SETTINGS } from '../lib/defaultEditorSettings'
import { getSupabase, isSupabaseConfigured } from '../lib/supabaseClient'
import type { TemplateApplyResult } from '../lib/templates'

const TABLE = 'user_editor_projects'

function isCloudPayload(v: unknown): v is CloudProjectPayload {
  if (!v || typeof v !== 'object') return false
  const o = v as Record<string, unknown>
  return (
    typeof o.projectName === 'string' &&
    Array.isArray(o.nodes) &&
    typeof o.rootId === 'string' &&
    typeof o.currentFileId === 'string' &&
    Array.isArray(o.openTabs) &&
    Array.isArray(o.expanded) &&
    typeof o.entryHtmlId === 'string' &&
    o.editorSettings !== null &&
    typeof o.editorSettings === 'object' &&
    (o.appTheme === 'dark' || o.appTheme === 'light')
  )
}

function rowFromDb(data: Record<string, unknown> | null): CloudProjectRow | null {
  if (!data) return null
  const id = data.id
  const user_id = data.user_id
  const name = data.name
  const payload = data.payload
  const updated_at = data.updated_at
  const is_public = data.is_public
  if (typeof id !== 'string' || typeof user_id !== 'string' || typeof name !== 'string') return null
  if (!isCloudPayload(payload)) return null
  return {
    id,
    user_id,
    name,
    payload,
    updated_at: String(updated_at ?? ''),
    is_public: Boolean(is_public),
  }
}

export function templateApplyResultToPayload(r: TemplateApplyResult, displayName: string): CloudProjectPayload {
  return {
    projectName: displayName,
    nodes: r.nodes,
    rootId: r.rootId,
    currentFileId: r.currentFileId,
    openTabs: r.openTabs,
    expanded: r.expandedIds,
    entryHtmlId: r.entryHtmlId,
    editorSettings: { ...DEFAULT_EDITOR_SETTINGS },
    appTheme: 'dark',
  }
}

export async function listUserProjects(userId: string): Promise<CloudProjectListItem[]> {
  if (!isSupabaseConfigured) return []
  const sb = getSupabase()!
  const { data, error } = await sb
    .from(TABLE)
    .select('id, name, updated_at, is_public')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false })

  if (error) {
    console.error('listUserProjects', error)
    throw new Error(error.message)
  }
  if (!Array.isArray(data)) return []
  return data
    .map((raw) => {
      const o = raw as Record<string, unknown>
      const id = o.id
      const name = o.name
      const updated_at = o.updated_at
      const is_public = o.is_public
      if (typeof id !== 'string' || typeof name !== 'string') return null
      return {
        id,
        name,
        updated_at: String(updated_at ?? ''),
        is_public: Boolean(is_public),
      } satisfies CloudProjectListItem
    })
    .filter((x): x is CloudProjectListItem => x !== null)
}

export async function fetchProjectById(projectId: string): Promise<CloudProjectRow | null> {
  if (!isSupabaseConfigured) return null
  const sb = getSupabase()!
  const { data, error } = await sb
    .from(TABLE)
    .select('id, user_id, name, payload, updated_at, is_public')
    .eq('id', projectId)
    .maybeSingle()

  if (error) {
    console.error('fetchProjectById', error)
    throw new Error(error.message)
  }
  return rowFromDb(data as Record<string, unknown> | null)
}

export async function insertProject(
  userId: string,
  name: string,
  payload: CloudProjectPayload,
  isPublic: boolean,
): Promise<string> {
  if (!isSupabaseConfigured) throw new Error('Supabase не настроен')
  const sb = getSupabase()!
  const { data, error } = await sb
    .from(TABLE)
    .insert({
      user_id: userId,
      name,
      payload,
      is_public: isPublic,
      updated_at: new Date().toISOString(),
    })
    .select('id')
    .single()

  if (error) {
    console.error('insertProject', error)
    throw new Error(error.message)
  }
  const id = (data as { id?: string } | null)?.id
  if (!id) throw new Error('Не удалось создать проект')
  return id
}

export async function updateProjectById(
  projectId: string,
  updates: { payload: CloudProjectPayload; name?: string },
): Promise<void> {
  if (!isSupabaseConfigured) return
  const sb = getSupabase()!
  const row: Record<string, unknown> = {
    payload: updates.payload,
    updated_at: new Date().toISOString(),
  }
  if (updates.name !== undefined) row.name = updates.name
  const { error } = await sb.from(TABLE).update(row).eq('id', projectId)
  if (error) {
    console.error('updateProjectById', error)
    throw new Error(error.message)
  }
}

export async function deleteProjectById(projectId: string): Promise<void> {
  if (!isSupabaseConfigured) return
  const sb = getSupabase()!
  const { error } = await sb.from(TABLE).delete().eq('id', projectId)
  if (error) {
    console.error('deleteProjectById', error)
    throw new Error(error.message)
  }
}
