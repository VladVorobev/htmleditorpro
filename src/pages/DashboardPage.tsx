import { useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { applyProjectTemplateChoice } from '../lib/templates'
import { insertProject, templateApplyResultToPayload } from '../services/cloudProject'
import { useProjectStore } from '../store/projectStore'

type TemplateId = 'landing' | 'portfolio' | 'empty'

function templateChoiceChar(t: TemplateId): string {
  if (t === 'landing') return '1'
  if (t === 'portfolio') return '2'
  return '3'
}

export function DashboardPage() {
  const { user, loading, isConfigured, signOut } = useAuth()
  const navigate = useNavigate()
  const fetchUserProjects = useProjectStore((s) => s.fetchUserProjects)
  const deleteProject = useProjectStore((s) => s.deleteProject)
  const userProjects = useProjectStore((s) => s.userProjects)
  const userProjectsLoading = useProjectStore((s) => s.userProjectsLoading)
  const userProjectsError = useProjectStore((s) => s.userProjectsError)

  const [search, setSearch] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [template, setTemplate] = useState<TemplateId>('empty')
  const [createBusy, setCreateBusy] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleteBusy, setDeleteBusy] = useState(false)

  useEffect(() => {
    if (user) void fetchUserProjects(user.id)
  }, [user, fetchUserProjects])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = [...userProjects].sort((a, b) => {
      const ta = new Date(a.updated_at).getTime()
      const tb = new Date(b.updated_at).getTime()
      return tb - ta
    })
    if (!q) return list
    return list.filter((p) => p.name.toLowerCase().includes(q))
  }, [userProjects, search])

  if (!isConfigured) {
    return (
      <div className="authPage">
        <div className="authCard dashboardCardWide">
          <h1 className="authTitle">Панель проектов</h1>
          <p className="authFormError">
            Supabase не настроен. Добавьте <code>.env</code> с <code>VITE_SUPABASE_URL</code> и{' '}
            <code>VITE_SUPABASE_ANON_KEY</code>, выполните SQL из <code>supabase/schema.sql</code>.
          </p>
          <p className="authMuted">
            После настройки облака здесь появятся ваши проекты. Редактор без облака доступен без входа со страницы
            входа.
          </p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="authPage">
        <p className="authMuted">Загрузка…</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const onCreate = async () => {
    if (!user) return
    const name = newName.trim()
    if (!name) {
      alert('Введите название проекта.')
      return
    }
    setCreateBusy(true)
    try {
      const result = await applyProjectTemplateChoice(templateChoiceChar(template))
      if (!result) {
        alert('Не удалось применить шаблон.')
        return
      }
      const payload = templateApplyResultToPayload(result, name)
      const id = await insertProject(user.id, name, payload, false)
      setCreateOpen(false)
      setNewName('')
      navigate(`/editor/${id}`)
    } catch (e) {
      alert(e instanceof Error ? e.message : String(e))
    } finally {
      setCreateBusy(false)
    }
  }

  const onConfirmDelete = async () => {
    if (!user || !deleteId) return
    setDeleteBusy(true)
    try {
      await deleteProject(user.id, deleteId)
      setDeleteId(null)
    } catch (e) {
      alert(e instanceof Error ? e.message : String(e))
    } finally {
      setDeleteBusy(false)
    }
  }

  return (
    <div className="authPage dashboardPage">
      <div className="authCard dashboardCardWide">
        <header className="dashboardHeader">
          <div>
            <h1 className="authTitle dashboardTitle">Мои проекты</h1>
            <p className="authMuted dashboardSubtitle">Поиск по названию · сначала новые</p>
          </div>
          <div className="dashboardHeaderActions">
            <button type="button" className="btn btnPrimary transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95" onClick={() => setCreateOpen(true)}>
              Создать новый проект
            </button>
            {user ? (
              <button type="button" className="btn" onClick={() => void signOut()}>
                Выйти
              </button>
            ) : null}
          </div>
        </header>

        <label className="dashboardSearch">
          <span className="authMuted">Поиск</span>
          <input
            className="authInput"
            type="search"
            placeholder="Название проекта…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        {userProjectsError ? <p className="authFormError">{userProjectsError}</p> : null}

        {userProjectsLoading ? <p className="authMuted">Загрузка…</p> : null}

        <div className="dashboardGrid">
          {filtered.map((p) => (
            <article key={p.id} className="projectCard">
              <h2 className="projectCardTitle">{p.name}</h2>
              <p className="projectCardMeta">
                Изменён: {p.updated_at ? new Date(p.updated_at).toLocaleString() : '—'}
              </p>
              <div className="projectCardActions">
                <button type="button" className="btn btnPrimary transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95" onClick={() => navigate(`/editor/${p.id}`)}>
                  Открыть
                </button>
                <button type="button" className="btn btnDanger transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95" onClick={() => setDeleteId(p.id)}>
                  Удалить
                </button>
              </div>
            </article>
          ))}
        </div>

        {!userProjectsLoading && !filtered.length ? (
          <p className="authMuted">Проектов пока нет. Создайте первый.</p>
        ) : null}
      </div>

      {createOpen ? (
        <div className="modalOverlay" role="dialog" aria-modal="true" aria-labelledby="create-project-title">
          <div className="modalCard">
            <h2 id="create-project-title" className="modalTitle">
              Новый проект
            </h2>
            <label className="authLabel">
              Название
              <input
                className="authInput"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Мой сайт"
                autoFocus
              />
            </label>
            <fieldset className="dashboardTemplateFieldset">
              <legend className="authMuted">Шаблон</legend>
              <label className="dashboardRadio">
                <input
                  type="radio"
                  name="tpl"
                  checked={template === 'landing'}
                  onChange={() => setTemplate('landing')}
                />
                Landing
              </label>
              <label className="dashboardRadio">
                <input
                  type="radio"
                  name="tpl"
                  checked={template === 'portfolio'}
                  onChange={() => setTemplate('portfolio')}
                />
                Portfolio
              </label>
              <label className="dashboardRadio">
                <input
                  type="radio"
                  name="tpl"
                  checked={template === 'empty'}
                  onChange={() => setTemplate('empty')}
                />
                Empty
              </label>
            </fieldset>
            <div className="modalActions">
              <button type="button" className="btn btnPrimary transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95" disabled={createBusy} onClick={() => void onCreate()}>
                {createBusy ? 'Создание…' : 'Создать и открыть'}
              </button>
              <button type="button" className="btn transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95" disabled={createBusy} onClick={() => setCreateOpen(false)}>
                Отмена
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {deleteId ? (
        <div className="modalOverlay" role="dialog" aria-modal="true" aria-labelledby="delete-project-title">
          <div className="modalCard">
            <h2 id="delete-project-title" className="modalTitle">
              Удалить проект?
            </h2>
            <p className="modalText">Действие необратимо: проект исчезнет из облака.</p>
            <div className="modalActions">
              <button
                type="button"
                className="btn btnDanger transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95"
                disabled={deleteBusy}
                onClick={() => void onConfirmDelete()}
              >
                {deleteBusy ? 'Удаление…' : 'Удалить'}
              </button>
              <button type="button" className="btn transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95" disabled={deleteBusy} onClick={() => setDeleteId(null)}>
                Отмена
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
