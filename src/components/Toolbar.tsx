import {
  Cloud,
  CloudDownload,
  CloudUpload,
  Download,
  FileText,
  FolderOpen,
  FolderPlus,
  FolderUp,
  GraduationCap,
  Grid,
  HelpCircle,
  LogOut,
  Menu,
  Minimize2,
  Moon,
  Plus,
  Redo2,
  Settings,
  Sparkles,
  Sun,
  Type,
  Undo2,
  Upload,
  User,
  WandSparkles,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { useAiAssistantStore } from '../store/aiAssistantStore'
import { useProjectStore } from '../store/projectStore'

type ToolbarProps = {
  onUndo: () => void
  onRedo: () => void
  onOpenHelp: () => void
}

function CloudStatusIndicator({
  tier,
  title,
}: {
  tier: 'offline' | 'online' | 'synced'
  title: string
}) {
  const fill =
    tier === 'offline' ? 'var(--muted)' : tier === 'synced' ? 'var(--ok)' : 'var(--warning)'
  return (
    <span className="cloudStatusWrap" title={title}>
      <span className="cloudStatusLabel">Cloud</span>
      <svg className="cloudStatusIcon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          fill={fill}
          d="M6.5 20a4.5 4.5 0 0 1-.35-8.98 6 6 0 0 1 11.17-1.32A4.5 4.5 0 0 1 18.5 19h-12z"
        />
      </svg>
    </span>
  )
}

type OpenMenu = null | 'tools' | 'file' | 'cloud' | 'profile'

const FONT_SIZE_OPTIONS = [10, 11, 12, 13, 14, 16, 18, 20, 22, 24, 28, 32]
const FONT_FAMILY_OPTIONS = [
  { value: 'monospace', label: 'Monospace' },
  { value: 'system', label: 'System' },
  { value: 'custom', label: 'Fira / JetBrains' },
] as const

export function Toolbar({ onUndo, onRedo, onOpenHelp }: ToolbarProps) {
  const { user, signOut, isConfigured, loading } = useAuth()
  const setCloudOperationBusy = useProjectStore((s) => s.setCloudOperationBusy)
  const cloudBusy = useProjectStore((s) => s.cloudOperationBusy)
  const cloudSyncPulse = useProjectStore((s) => s.cloudSyncPulse)
  const currentProjectId = useProjectStore((s) => s.currentProjectId)
  const loadProject = useProjectStore((s) => s.loadProject)
  const saveToCloud = useProjectStore((s) => s.saveToCloud)
  const [cloudJustSynced, setCloudJustSynced] = useState(false)

  useEffect(() => {
    if (cloudSyncPulse === 0) return
    setCloudJustSynced(true)
    const t = window.setTimeout(() => setCloudJustSynced(false), 4200)
    return () => window.clearTimeout(t)
  }, [cloudSyncPulse])

  const cloudTier: 'offline' | 'online' | 'synced' = !isConfigured
    ? 'offline'
    : !user
      ? 'offline'
      : cloudJustSynced
        ? 'synced'
        : 'online'

  const cloudTitle = !isConfigured
    ? 'Supabase не настроен — проверьте .env'
    : !user
      ? 'Войдите, чтобы сохранять проект в облаке'
      : cloudJustSynced
        ? 'Синхронизация с облаком выполнена'
        : 'Аккаунт активен — используйте «В облако» / «Из облака»'
  const formatCurrentFile = useProjectStore((s) => s.formatCurrentFile)
  const minifyCurrentFile = useProjectStore((s) => s.minifyCurrentFile)
  const uploadFile = useProjectStore((s) => s.uploadFile)
  const uploadFolder = useProjectStore((s) => s.uploadFolder)
  const exportZip = useProjectStore((s) => s.exportZip)
  const createFile = useProjectStore((s) => s.createFile)
  const createFileFromTemplate = useProjectStore((s) => s.createFileFromTemplate)
  const createFolder = useProjectStore((s) => s.createFolder)
  const resetProject = useProjectStore((s) => s.resetProject)
  const setEntryHtmlId = useProjectStore((s) => s.setEntryHtmlId)
  const currentFileId = useProjectStore((s) => s.currentFileId)
  const editorSettings = useProjectStore((s) => s.editorSettings)
  const setEditorSettings = useProjectStore((s) => s.setEditorSettings)
  const appTheme = useProjectStore((s) => s.appTheme)
  const toggleAppTheme = useProjectStore((s) => s.toggleAppTheme)
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuRootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onClickOutside = (ev: MouseEvent) => {
      if (!menuRootRef.current) return
      if (!menuRootRef.current.contains(ev.target as Node)) {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onEsc = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [])

  const itemTextClass = 'hidden lg:inline'
  const menuButtonClass =
    'btn inline-flex items-center gap-2 whitespace-nowrap px-3 py-2 text-xs md:text-sm transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95'
  const menuPanelClass =
    'dropdownEnter absolute right-0 top-[calc(100%+8px)] z-[400] min-w-[260px] max-h-[70vh] overflow-auto rounded-xl border border-white/15 bg-[var(--panel)] p-2 shadow-2xl backdrop-blur'
  const menuItemClass =
    'w-full rounded-lg border border-transparent px-3 py-2 text-left text-sm transition-all duration-200 ease-out hover:border-white/10 hover:bg-white/10 hover:shadow-lg active:scale-95'

  const runCloudSave = () => {
    void (async () => {
      setCloudOperationBusy(true)
      try {
        await saveToCloud()
        alert('Проект сохранён в облаке.')
      } catch (e) {
        alert(e instanceof Error ? e.message : String(e))
      } finally {
        setCloudOperationBusy(false)
      }
    })()
  }

  const runCloudLoad = () => {
    if (!currentProjectId) return
    if (!window.confirm('Сбросить несохранённые изменения и загрузить версию из облака?')) return
    void (async () => {
      setCloudOperationBusy(true)
      try {
        await loadProject(currentProjectId)
        useProjectStore.getState().incrementCloudSyncPulse()
      } catch (e) {
        alert(e instanceof Error ? e.message : String(e))
      } finally {
        setCloudOperationBusy(false)
      }
    })()
  }

  return (
    <div className="toolbar relative w-full" ref={menuRootRef}>
      <div className="hidden w-full items-center justify-between gap-2 md:flex">
        <div className="flex min-w-0 items-center gap-2">
          <div className="brand shrink-0" title="HTML Editor Pro">
            <div className="logo" aria-hidden="true" />
            <div className="title hidden lg:block">HTML Editor Pro</div>
          </div>

          <button className={menuButtonClass} onClick={onOpenHelp} title="Help">
            <HelpCircle className="h-4 w-4" />
            <span className={itemTextClass}>Help</span>
          </button>
          <button className={menuButtonClass} onClick={onUndo} title="Undo (Ctrl+Z)">
            <Undo2 className="h-4 w-4" />
            <span className={itemTextClass}>Undo</span>
          </button>
          <button className={menuButtonClass} onClick={onRedo} title="Redo (Ctrl+Y)">
            <Redo2 className="h-4 w-4" />
            <span className={itemTextClass}>Redo</span>
          </button>
          <div className="divider hidden lg:block" />

          <button
            type="button"
            className={menuButtonClass + ' btnPrimary aiStudioBtnGlow'}
            title="Полноэкранный AI-ассистент"
            onClick={() => useAiAssistantStore.getState().open()}
          >
            <Sparkles className="h-4 w-4" />
            <span className={itemTextClass}>AI Studio</span>
          </button>
          <Link className={menuButtonClass + ' learnAcademyBtn'} to="/learn" title="Академия">
            <GraduationCap className="h-4 w-4" />
            <span className={itemTextClass}>Академия</span>
          </Link>
          {user && isConfigured ? (
            <Link className={menuButtonClass} to="/dashboard" title="Мои проекты">
              <FolderOpen className="h-4 w-4" />
              <span className={itemTextClass}>Мои проекты</span>
            </Link>
          ) : null}
          <div className="divider hidden lg:block" />
          <button className={menuButtonClass} onClick={() => void uploadFile()} title="Upload файла">
            <Upload className="h-4 w-4" />
            <span className={itemTextClass}>Upload</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              className={menuButtonClass}
              title="Инструменты редактора"
              onClick={() => setOpenMenu((m) => (m === 'tools' ? null : 'tools'))}
            >
              <Wrench className="h-4 w-4" />
              <span className={itemTextClass}>Tools</span>
            </button>
            {openMenu === 'tools' ? (
              <div className={menuPanelClass}>
                <button className={menuItemClass} onClick={() => void formatCurrentFile()} title="Ctrl+Shift+F">
                  <WandSparkles className="mr-2 inline h-4 w-4" /> Format (Ctrl+Shift+F)
                </button>
                <button className={menuItemClass} onClick={() => minifyCurrentFile()} title="Minify">
                  <Minimize2 className="mr-2 inline h-4 w-4" /> Minify
                </button>
                <button
                  className={menuItemClass + (editorSettings.autoFormatOnSave ? ' btnPrimary' : '')}
                  onClick={() => setEditorSettings((s) => ({ ...s, autoFormatOnSave: !s.autoFormatOnSave }))}
                  title="Ctrl+S format on save"
                >
                  <Zap className="mr-2 inline h-4 w-4" /> Auto-format
                </button>
                <div className="my-1 h-px bg-white/10" />
                <button
                  className={menuItemClass + (editorSettings.editorWordWrap ? ' btnPrimary' : '')}
                  onClick={() => setEditorSettings((s) => ({ ...s, editorWordWrap: !s.editorWordWrap }))}
                  title="Word wrap"
                >
                  <Type className="mr-2 inline h-4 w-4" /> Wrap
                </button>
                <button
                  className={menuItemClass + (editorSettings.editorMinimap ? ' btnPrimary' : '')}
                  onClick={() => setEditorSettings((s) => ({ ...s, editorMinimap: !s.editorMinimap }))}
                  title="Minimap"
                >
                  <Grid className="mr-2 inline h-4 w-4" /> Minimap
                </button>
                <div className="my-1 h-px bg-white/10" />
                <label className="block px-2 py-1 text-xs text-[var(--muted)]">Font Size</label>
                <select
                  className="toolbarMenuSelect w-full rounded-lg border border-white/15 px-2 py-2 text-sm"
                  value={editorSettings.editorFontSize}
                  onChange={(ev) =>
                    setEditorSettings((s) => ({
                      ...s,
                      editorFontSize: Number(ev.target.value),
                    }))
                  }
                  title="Размер шрифта"
                >
                  {FONT_SIZE_OPTIONS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
                <label className="mt-2 block px-2 py-1 text-xs text-[var(--muted)]">Font Family</label>
                <select
                  className="toolbarMenuSelect w-full rounded-lg border border-white/15 px-2 py-2 text-sm"
                  value={editorSettings.editorFontFamily}
                  onChange={(ev) =>
                    setEditorSettings((s) => ({
                      ...s,
                      editorFontFamily: ev.target.value as 'monospace' | 'system' | 'custom',
                    }))
                  }
                  title="Семейство шрифта редактора"
                >
                  {FONT_FAMILY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>

          <div className="relative">
            <button
              className={menuButtonClass}
              title="Файлы"
              onClick={() => setOpenMenu((m) => (m === 'file' ? null : 'file'))}
            >
              <FileText className="h-4 w-4" />
              <span className={itemTextClass}>File</span>
            </button>
            {openMenu === 'file' ? (
              <div className={menuPanelClass}>
                <button
                  className={menuItemClass}
                  onClick={() => void createFileFromTemplate()}
                  title="Создать файл из шаблона"
                >
                  <Plus className="mr-2 inline h-4 w-4" /> New from Template
                </button>
                <button className={menuItemClass} onClick={() => createFolder()} title="Новая папка">
                  <FolderPlus className="mr-2 inline h-4 w-4" /> New Folder
                </button>
                <button className={menuItemClass} onClick={() => void createFile()} title="Новый файл">
                  <Plus className="mr-2 inline h-4 w-4" /> New File
                </button>
                <div className="my-1 h-px bg-white/10" />
                <button className={menuItemClass} onClick={() => void uploadFolder()} title="Upload folder">
                  <FolderUp className="mr-2 inline h-4 w-4" /> Upload Folder
                </button>
                <button className={menuItemClass} onClick={() => void exportZip()} title="Download ZIP">
                  <Download className="mr-2 inline h-4 w-4" /> Download ZIP
                </button>
                <div className="my-1 h-px bg-white/10" />
                <button
                  className={menuItemClass}
                  onClick={() => setEntryHtmlId(currentFileId)}
                  title="Сделать текущий файл точкой входа"
                >
                  <Settings className="mr-2 inline h-4 w-4" /> Set entry HTML
                </button>
                <button className={menuItemClass + ' btnDanger'} onClick={() => void resetProject()} title="Reset">
                  <X className="mr-2 inline h-4 w-4" /> Reset project
                </button>
              </div>
            ) : null}
          </div>

          <div className="relative">
            <button
              className={menuButtonClass}
              title={cloudTitle}
              onClick={() => setOpenMenu((m) => (m === 'cloud' ? null : 'cloud'))}
            >
              <Cloud className="h-4 w-4" />
              <span className={itemTextClass}>Cloud</span>
            </button>
            {openMenu === 'cloud' ? (
              <div className={menuPanelClass}>
                <button
                  className={menuItemClass}
                  disabled={!user || !isConfigured || !currentProjectId || cloudBusy}
                  onClick={runCloudSave}
                  title="Сохранить в облаке"
                >
                  <CloudUpload className="mr-2 inline h-4 w-4" /> В облако
                </button>
                <button
                  className={menuItemClass}
                  disabled={!user || !isConfigured || !currentProjectId || cloudBusy}
                  onClick={runCloudLoad}
                  title="Загрузить из облака"
                >
                  <CloudDownload className="mr-2 inline h-4 w-4" /> Из облака
                </button>
                <div className="my-1 h-px bg-white/10" />
                <div className="px-3 py-2 text-xs text-[var(--muted)]">
                  <CloudStatusIndicator tier={cloudTier} title={cloudTitle} />
                </div>
              </div>
            ) : null}
          </div>

          <button
            className={menuButtonClass + (appTheme === 'light' ? ' btnPrimary' : '')}
            onClick={() => toggleAppTheme()}
            title="Переключить тему"
          >
            {appTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {!loading ? (
            <div className="relative">
              <button
                className={menuButtonClass}
                title="Профиль"
                onClick={() => setOpenMenu((m) => (m === 'profile' ? null : 'profile'))}
              >
                <User className="h-4 w-4" />
                <span className={itemTextClass}>{user?.email?.split('@')[0] ?? 'Profile'}</span>
              </button>
              {openMenu === 'profile' ? (
                <div className={menuPanelClass}>
                  {user ? (
                    <>
                      <div className="px-3 py-2 text-sm">
                        <div className="text-xs text-[var(--muted)]">ID пользователя</div>
                        <div className="break-all font-mono text-xs">{user.id}</div>
                      </div>
                      <div className="my-1 h-px bg-white/10" />
                      <button
                        className={menuItemClass}
                        type="button"
                        onClick={() => {
                          void signOut()
                        }}
                        title="Выйти"
                      >
                        <LogOut className="mr-2 inline h-4 w-4" /> Выйти
                      </button>
                    </>
                  ) : (
                    <div className="grid gap-2 p-1">
                      <Link className="btn" to="/login">
                        Войти
                      </Link>
                      <Link className="btn btnPrimary" to="/register">
                        Регистрация
                      </Link>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex w-full items-center justify-between md:hidden">
        <div className="brand" title="HTML Editor Pro">
          <div className="logo" aria-hidden="true" />
          <div className="title">HTML Editor Pro</div>
        </div>
        <button className={menuButtonClass} title="Открыть меню" onClick={() => setMobileOpen(true)}>
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[250] bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)}>
          <aside
            className="absolute right-0 top-0 h-full w-[92vw] max-w-sm overflow-y-auto border-l border-white/10 bg-[var(--panel)] p-4 shadow-2xl"
            onClick={(ev) => ev.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-bold">Меню</div>
              <button className="btn" onClick={() => setMobileOpen(false)} title="Закрыть">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-2">
              <button className="btn text-left" onClick={onOpenHelp} title="Help">
                <HelpCircle className="mr-2 inline h-4 w-4" /> Help
              </button>
              <button className="btn text-left" onClick={onUndo} title="Undo">
                <Undo2 className="mr-2 inline h-4 w-4" /> Undo
              </button>
              <button className="btn text-left" onClick={onRedo} title="Redo">
                <Redo2 className="mr-2 inline h-4 w-4" /> Redo
              </button>
              <button className="btn btnPrimary aiStudioBtnGlow text-left" onClick={() => useAiAssistantStore.getState().open()}>
                <Sparkles className="mr-2 inline h-4 w-4" /> AI Studio
              </button>
              <Link className="btn learnAcademyBtn text-left" to="/learn" onClick={() => setMobileOpen(false)}>
                <GraduationCap className="mr-2 inline h-4 w-4" /> Академия
              </Link>
              {user && isConfigured ? (
                <Link className="btn text-left" to="/dashboard" onClick={() => setMobileOpen(false)}>
                  <FolderOpen className="mr-2 inline h-4 w-4" /> Мои проекты
                </Link>
              ) : null}
              <button className="btn text-left" onClick={() => void uploadFile()}>
                <Upload className="mr-2 inline h-4 w-4" /> Upload
              </button>
              <button className="btn text-left" onClick={() => void uploadFolder()}>
                <FolderUp className="mr-2 inline h-4 w-4" /> Upload Folder
              </button>
              <button className="btn text-left" onClick={() => void formatCurrentFile()}>
                <WandSparkles className="mr-2 inline h-4 w-4" /> Format (Ctrl+Shift+F)
              </button>
              <button className="btn text-left" onClick={() => minifyCurrentFile()}>
                <Minimize2 className="mr-2 inline h-4 w-4" /> Minify
              </button>
              <button
                className={'btn text-left ' + (editorSettings.autoFormatOnSave ? 'btnPrimary' : '')}
                onClick={() =>
                  setEditorSettings((s) => ({ ...s, autoFormatOnSave: !s.autoFormatOnSave }))
                }
              >
                <Zap className="mr-2 inline h-4 w-4" /> Auto-format
              </button>
              <button className="btn text-left" onClick={() => void exportZip()}>
                <Download className="mr-2 inline h-4 w-4" /> Download ZIP
              </button>
              <button className="btn text-left" onClick={() => setEntryHtmlId(currentFileId)}>
                <Settings className="mr-2 inline h-4 w-4" /> Set entry HTML
              </button>
              <button className="btn text-left" onClick={() => void createFileFromTemplate()}>
                <Plus className="mr-2 inline h-4 w-4" /> New from Template
              </button>
              <button className="btn text-left" onClick={() => createFolder()}>
                <FolderPlus className="mr-2 inline h-4 w-4" /> New Folder
              </button>
              <button className={'btn text-left ' + (appTheme === 'light' ? 'btnPrimary' : '')} onClick={toggleAppTheme}>
                {appTheme === 'dark' ? (
                  <Sun className="mr-2 inline h-4 w-4" />
                ) : (
                  <Moon className="mr-2 inline h-4 w-4" />
                )}
                Theme
              </button>
              <button className="btn text-left" disabled={!user || !isConfigured || !currentProjectId || cloudBusy} onClick={runCloudSave}>
                <CloudUpload className="mr-2 inline h-4 w-4" /> В облако
              </button>
              <button className="btn text-left" disabled={!user || !isConfigured || !currentProjectId || cloudBusy} onClick={runCloudLoad}>
                <CloudDownload className="mr-2 inline h-4 w-4" /> Из облака
              </button>
              {user ? (
                <button
                  className="btn text-left"
                  onClick={() => {
                    void signOut()
                    setMobileOpen(false)
                  }}
                >
                  <LogOut className="mr-2 inline h-4 w-4" /> Выйти
                </button>
              ) : (
                <>
                  <Link className="btn text-left" to="/login" onClick={() => setMobileOpen(false)}>
                    Войти
                  </Link>
                  <Link className="btn btnPrimary text-left" to="/register" onClick={() => setMobileOpen(false)}>
                    Регистрация
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  )
}
