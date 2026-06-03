import { GitBranch, GraduationCap, Phone, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SITE_GITHUB_URL, SITE_PHONE_TEL, SITE_PRODUCT_NAME, SITE_TELEGRAM_URL } from '../constants/siteContact'
import { useContactModalStore } from '../store/contactModalStore'

const iconLink =
  'flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-gray-500 transition-all duration-200 hover:border-gray-300 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-400 dark:hover:border-gray-600 dark:hover:bg-gray-800 dark:hover:text-indigo-300'

/** Узкая полоса подвала в IDE: контакты и быстрые ссылки. */
export function EditorFooterBar() {
  const openContactModal = useContactModalStore((s) => s.openContactModal)

  return (
    <footer className="editorFooterBar" role="contentinfo">
      <div className="editorFooterBarInner">
        <span className="editorFooterBarCopy" title={SITE_PRODUCT_NAME}>
          {SITE_PRODUCT_NAME} © 2026
        </span>
        <div className="editorFooterBarActions">
          <button
            type="button"
            className="editorFooterBarMailBtn"
            title="Написать в поддержку"
            onClick={() => openContactModal()}
          >
            <Send className="h-3.5 w-3.5" aria-hidden />
            <span>Написать нам</span>
          </button>
          <a className={iconLink} href={SITE_TELEGRAM_URL} target="_blank" rel="noreferrer" title="Telegram">
            <span className="text-[10px] font-bold" aria-hidden>
              TG
            </span>
            <span className="sr-only">Telegram</span>
          </a>
          <a className={iconLink} href={`tel:${SITE_PHONE_TEL}`} title={SITE_PHONE_TEL}>
            <Phone className="h-3.5 w-3.5" aria-hidden />
            <span className="sr-only">Телефон</span>
          </a>
          <a className={iconLink} href={SITE_GITHUB_URL} target="_blank" rel="noreferrer" title="GitHub">
            <GitBranch className="h-3.5 w-3.5" aria-hidden />
            <span className="sr-only">GitHub</span>
          </a>
          <Link className={iconLink} to="/learn" title="Академия">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden />
            <span className="sr-only">Академия</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
