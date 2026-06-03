import { useEffect } from 'react'
import { useProjectStore } from '../../store/projectStore'

/**
 * Редактор держит body { overflow: hidden } для внутренних скроллов панелей.
 * Страницы Академии — длинный документ: включаем прокрутку у body и растягиваем #root по контенту.
 * Тема приложения (Theme) синхронизируется с :root[data-theme], как в редакторе.
 */
export function LearnScrollWrapper({ children }: { children: React.ReactNode }) {
  const appTheme = useProjectStore((s) => s.appTheme)

  useEffect(() => {
    document.body.classList.add('learn-scroll')
    document.documentElement.setAttribute('data-theme', appTheme === 'light' ? 'light' : 'dark')
    return () => {
      document.body.classList.remove('learn-scroll')
    }
  }, [appTheme])

  return <>{children}</>
}
