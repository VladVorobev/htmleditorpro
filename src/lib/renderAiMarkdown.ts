import DOMPurify from 'dompurify'
import { marked } from 'marked'

/** Безопасный HTML для ответов ассистента (код в <pre>/<code> с моноширинным шрифтом в CSS). */
export function renderAiMarkdownToHtml(markdown: string): string {
  const raw = marked.parse(markdown, { async: false })
  const html = typeof raw === 'string' ? raw : ''
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'p',
      'br',
      'strong',
      'em',
      'b',
      'i',
      'ul',
      'ol',
      'li',
      'h1',
      'h2',
      'h3',
      'h4',
      'code',
      'pre',
      'blockquote',
      'a',
      'hr',
      'table',
      'thead',
      'tbody',
      'tr',
      'th',
      'td',
    ],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
  })
}
