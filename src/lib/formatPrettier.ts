import type { FileType } from '../types/project'

export async function formatWithPrettier(content: string, t: FileType) {
  const prettier = (await import('prettier/standalone')).default
  const htmlPlugin = (await import('prettier/plugins/html')).default
  const babelPlugin = (await import('prettier/plugins/babel')).default
  const estreePlugin = (await import('prettier/plugins/estree')).default
  const postcssPlugin = (await import('prettier/plugins/postcss')).default
  const markdownPlugin = (await import('prettier/plugins/markdown')).default

  const parser =
    t === 'html' ? 'html'
    : t === 'css' ? 'css'
    : t === 'js' ? 'babel'
    : t === 'json' ? 'json'
    : t === 'md' ? 'markdown'
    : t === 'svg' ? 'html'
    : 'babel'

  return prettier.format(content, {
    parser,
    plugins: [estreePlugin, babelPlugin, postcssPlugin, markdownPlugin, htmlPlugin],
    printWidth: 100,
    tabWidth: 2,
    singleQuote: true,
    trailingComma: 'es5',
  })
}
