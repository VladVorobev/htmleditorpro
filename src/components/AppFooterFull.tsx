import { Copy, GitBranch, Phone, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GUEST_EDITOR_PATH } from '../constants'
import {
  SITE_COPYRIGHT,
  SITE_DOCS_WEBCONTAINERS_URL,
  SITE_GITHUB_URL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  SITE_PRODUCT_NAME,
  SITE_SUPPORT_EMAIL,
  SITE_TELEGRAM_HANDLE,
  SITE_TELEGRAM_URL,
} from '../constants/siteContact'
import { useContactModalStore } from '../store/contactModalStore'

const linkBase =
  'text-sm text-indigo-600 transition-colors duration-200 hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200'
const linkExternal = `${linkBase} inline-flex items-center gap-1`

async function copySupportAddressToClipboard(): Promise<void> {
  try {
    await navigator.clipboard.writeText(SITE_SUPPORT_EMAIL)
    window.alert(
      `Адрес скопирован в буфер обмена:\n${SITE_SUPPORT_EMAIL}\n\nВставьте его в почтовый клиент при необходимости.`,
    )
  } catch {
    window.prompt('Скопируйте адрес поддержки:', SITE_SUPPORT_EMAIL)
  }
}

type AppFooterFullProps = {
  className?: string
  /** Внутри модалки — меньше верхнего поля. */
  variant?: 'standalone' | 'embedded'
}

export function AppFooterFull({ className = '', variant = 'standalone' }: AppFooterFullProps) {
  const openContactModal = useContactModalStore((s) => s.openContactModal)
  const top =
    variant === 'embedded'
      ? 'mt-8 border-t border-gray-200 pt-8 dark:border-gray-700'
      : 'mt-12 border-t border-gray-200 pt-10 dark:border-gray-700'

  return (
    <footer className={`${top} ${className}`.trim()} role="contentinfo">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="logo h-11 w-11 shrink-0 rounded-xl" aria-hidden />
            <div>
              <p className="text-base font-bold text-gray-900 dark:text-white">{SITE_PRODUCT_NAME}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">IDE нового поколения</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            Образовательная среда разработки с искусственным интеллектом, WebContainer и интерактивной Академией — от первой
            страницы до fullstack-проектов в браузере.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Продукт</h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link className={linkBase} to={GUEST_EDITOR_PATH}>
                Редактор
              </Link>
            </li>
            <li>
              <Link className={linkBase} to="/learn">
                Академия (12 курсов)
              </Link>
            </li>
            <li>
              <Link className={linkBase} to={GUEST_EDITOR_PATH} title="Откройте редактор и нажмите «AI Studio» на панели">
                AI Studio
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Ресурсы</h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link className={linkBase} to={GUEST_EDITOR_PATH} title="Справка открывается кнопкой Help в редакторе">
                Справка
              </Link>
            </li>
            <li>
              <a className={linkExternal} href={SITE_DOCS_WEBCONTAINERS_URL} target="_blank" rel="noreferrer">
                Документация WebContainers
              </a>
            </li>
            <li>
              <a className={linkExternal} href={SITE_GITHUB_URL} target="_blank" rel="noreferrer">
                <GitBranch className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Контакты</h3>
          <ul className="flex flex-col gap-3">
            <li>
              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-800 transition hover:border-indigo-300 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-100 dark:hover:border-indigo-600 dark:hover:bg-indigo-900/40"
                onClick={() => openContactModal()}
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden />
                Написать нам
              </button>
            </li>
            <li className="flex flex-wrap items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <span className="font-mono select-all">{SITE_SUPPORT_EMAIL}</span>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-2 py-1 text-indigo-600 transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:hover:bg-gray-700"
                onClick={() => void copySupportAddressToClipboard()}
              >
                <Copy className="h-3.5 w-3.5" aria-hidden />
                Копировать
              </button>
            </li>
            <li>
              <a className={linkExternal} href={SITE_TELEGRAM_URL} target="_blank" rel="noreferrer">
                Telegram {SITE_TELEGRAM_HANDLE}
              </a>
            </li>
            <li>
              <a className={linkExternal} href={`tel:${SITE_PHONE_TEL}`}>
                <Phone className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
                {SITE_PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl border-t border-gray-200 pt-6 text-center text-xs leading-relaxed text-gray-500 dark:border-gray-700 dark:text-gray-400">
        {SITE_COPYRIGHT}
      </p>
    </footer>
  )
}
