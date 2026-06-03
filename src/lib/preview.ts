import DOMPurify from 'dompurify'
import { marked } from 'marked'
import type { FileType, ProjectNode } from '../types/project'
import { guessFileType } from './projectUtils'

/**
 * JSON внутри <script>: любой `</script>` в строках ломает разбор HTML и «вытекает» на страницу.
 * Замена `<` на \u003c в литерале — стандартный приём (данные остаются корректными для JS).
 */
function jsonLiteralForScriptTag(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

/** В пользовательском JS внутри <script> последовательность </script> закрывает тег. */
function escapeInlineScriptSource(js: string): string {
  return js.replace(/<\/script/gi, '<\\/script')
}

/** Аналогично для <style>. */
function escapeInlineStyleSource(css: string): string {
  return css.replace(/<\/style/gi, '<\\/style')
}

export function escapeHtml(s: string) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

export function buildPreviewSrcDoc(
  nodes: ProjectNode[],
  entryHtmlId: string,
  activeFileId: string,
) {
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const entry = byId.get(entryHtmlId)
  const active = byId.get(activeFileId)
  const activeType = active?.fileType ?? (active ? guessFileType(active.name) : 'txt')

  const cssFiles = nodes.filter((n) => n.kind === 'file' && (n.fileType ?? guessFileType(n.name)) === 'css')
  const jsFiles = nodes.filter((n) => n.kind === 'file' && (n.fileType ?? guessFileType(n.name)) === 'js')
  const allFiles = nodes.filter((n) => n.kind === 'file')
  const imageLikeFiles = allFiles.filter((n) => {
    const t = n.fileType ?? guessFileType(n.name)
    return t === 'image' || t === 'svg'
  })

  const svgToDataUrl = (svg: string) => {
    const encoded = btoa(unescape(encodeURIComponent(svg)))
    return `data:image/svg+xml;base64,${encoded}`
  }

  const imageNameToDataUrl = new Map<string, string>()
  for (const f of imageLikeFiles) {
    const t = f.fileType ?? guessFileType(f.name)
    if (t === 'image' && f.content?.startsWith('data:')) {
      imageNameToDataUrl.set(f.name, f.content)
    } else if (t === 'svg') {
      imageNameToDataUrl.set(f.name, svgToDataUrl(f.content ?? ''))
    }
  }

  const escapeReg = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const replaceAssetRefs = (input: string) => {
    let out = input
    for (const [name, dataUrl] of imageNameToDataUrl.entries()) {
      const safe = escapeReg(name)
      out = out.replace(new RegExp(`(["'])\\.?\\/?${safe}\\1`, 'g'), `$1${dataUrl}$1`)
      out = out.replace(
        new RegExp(`url\\(\\s*(['"]?)\\.?\\/?${safe}\\1\\s*\\)`, 'g'),
        `url("${dataUrl}")`,
      )
    }
    return out
  }

  const css = escapeInlineStyleSource(replaceAssetRefs(cssFiles.map((f) => f.content ?? '').join('\n')))
  const js = escapeInlineScriptSource(jsFiles.map((f) => f.content ?? '').join('\n'))

  const renderHeader = (label: string) => `
    <div style="padding:10px 12px;border-bottom:1px solid rgba(0,0,0,.08);font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial;display:flex;justify-content:space-between;gap:10px;align-items:center;">
      <div style="font-weight:800;">Preview</div>
      <div style="opacity:.65;font-size:12px;">${label}</div>
    </div>
  `

  const textMimeByType = (t: FileType) => {
    if (t === 'json') return 'application/json; charset=utf-8'
    if (t === 'txt') return 'text/plain; charset=utf-8'
    if (t === 'md') return 'text/markdown; charset=utf-8'
    if (t === 'svg') return 'image/svg+xml; charset=utf-8'
    if (t === 'css') return 'text/css; charset=utf-8'
    if (t === 'js') return 'text/javascript; charset=utf-8'
    if (t === 'html') return 'text/html; charset=utf-8'
    return 'text/plain; charset=utf-8'
  }

  const virtualFiles: Record<string, { content: string; mime: string }> = {}
  for (const f of allFiles) {
    const t = f.fileType ?? guessFileType(f.name)
    if (t === 'image') continue
    const content = f.content ?? ''
    virtualFiles[f.name] = { content, mime: textMimeByType(t) }
  }

  const vfsLiteral = jsonLiteralForScriptTag(virtualFiles)

  const consoleBridge = `
    <script>
      (function(){
        var __heVfs = ${vfsLiteral};
        function post(type, payload){
          try{ parent.postMessage({ type: type, ...payload }, '*'); }catch(e){}
        }
        function normalizePath(path){
          var p = String(path || '').trim();
          p = p.split('#')[0].split('?')[0];
          if(p.startsWith('./')) p = p.slice(2);
          if(p.startsWith('/')) p = p.slice(1);
          return p;
        }
        function tryResolveVfs(path){
          var p = normalizePath(path);
          if(!p) return null;
          if(__heVfs[p]) return __heVfs[p];
          var file = p.split('/').pop();
          if(file && __heVfs[file]) return __heVfs[file];
          return null;
        }
        var __origFetch = window.fetch.bind(window);
        window.fetch = function(input, init){
          try{
            var raw = typeof input === 'string' ? input : (input && input.url ? input.url : '');
            var v = tryResolveVfs(raw);
            if(v){
              return Promise.resolve(new Response(v.content, { status: 200, headers: { 'Content-Type': v.mime } }));
            }
          }catch(e){}
          return __origFetch(input, init);
        };
        function stringifyArg(a){
          try{
            if(a === undefined) return 'undefined';
            if(a === null) return 'null';
            if(typeof a === 'string') return a;
            if(typeof a === 'number' || typeof a === 'boolean') return String(a);
            if(a instanceof Error) return a.stack || (a.name + ': ' + a.message);
            return JSON.stringify(a);
          }catch(e){
            try{ return String(a); }catch(_){ return '[unserializable]' }
          }
        }
        ['log','warn','error'].forEach(function(name){
          var orig = console[name];
          console[name] = function(){
            var arr = [];
            for(var i=0;i<arguments.length;i++) arr.push(stringifyArg(arguments[i]));
            orig.apply(console, arguments);
            post('he-console', { level: name, payload: arr });
          };
        });
        window.addEventListener('error', function(ev){
          post('he-console', { level:'error', payload: [ev.message || 'Runtime error', (ev.filename||'') + ':' + ev.lineno + ':' + ev.colno] });
        });

        var inspectEnabled = false;
        function computeStyles(el){
          try{
            var cs = window.getComputedStyle(el);
            var props = [
              'display','color','background-color','font-size','font-weight',
              'position','width','height','margin','padding','border','border-radius'
            ];
            var out = {};
            props.forEach(function(p){ out[p] = cs.getPropertyValue(p); });
            return out;
          }catch(e){
            return {};
          }
        }

        window.addEventListener('message', function(ev){
          try{
            var data = ev.data || {};
            if(data.type === 'he-inspect'){
              inspectEnabled = !!data.enabled;
            }
          }catch(e){}
        });

        document.addEventListener('click', function(ev){
          if(inspectEnabled){
            ev.preventDefault();
            ev.stopPropagation();
            var t = ev.target;
            if(!t || !(t instanceof Element)) return;
            var selector = t.tagName.toLowerCase();
            if(t.id) selector += '#' + t.id;
            var cls = (t.className && String(t.className)).trim().split(/\\s+/).filter(Boolean);
            if(cls.length) selector += '.' + cls.slice(0,2).join('.');
            parent.postMessage({
              type: 'he-inspected',
              selector: selector,
              tag: t.tagName,
              id: t.id || '',
              className: t.className || '',
              styles: computeStyles(t)
            }, '*');
            return;
          }

          var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
          if(!a) return;
          var href = a.getAttribute('href') || '';
          if(!href) return;
          if(href.startsWith('http:') || href.startsWith('https:') || href.startsWith('mailto:')) return;
          var clean = href.split('#')[0].split('?')[0];
          if(clean.toLowerCase().endsWith('.html') || clean.toLowerCase().endsWith('.htm')){
            ev.preventDefault();
            post('he-navigate', { href: clean });
          }
        }, true);
      })();
    </script>
  `

  let bodyHtml = ''
  if (activeType === 'md') {
    const rendered = marked.parse(active?.content ?? '')
    const html = DOMPurify.sanitize(typeof rendered === 'string' ? rendered : '')
    bodyHtml = renderHeader(`${active?.name ?? '—'} • md`) + `<div style="padding:12px;">${html}</div>`
  } else if (activeType === 'json') {
    let pretty = active?.content ?? ''
    try {
      pretty = JSON.stringify(JSON.parse(pretty), null, 2)
    } catch {
      // ignore
    }
    bodyHtml =
      renderHeader(`${active?.name ?? '—'} • json`) +
      `<div style="padding:12px;"><pre style="white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,Menlo,Monaco,Consolas,'Courier New',monospace;margin:0;">${escapeHtml(pretty)}</pre></div>`
  } else if (activeType === 'svg') {
    bodyHtml =
      renderHeader(`${active?.name ?? '—'} • svg`) +
      `<div style="padding:12px;">${active?.content ?? ''}</div>`
  } else if (activeType === 'image') {
    const src = active?.content ?? ''
    bodyHtml =
      renderHeader(`${active?.name ?? '—'} • image`) +
      `<div style="padding:12px;"><img src="${escapeHtml(src)}" style="max-width:100%;height:auto;display:block;margin:0 auto;" alt="" /></div>`
  } else if (activeType === 'txt') {
    bodyHtml =
      renderHeader(`${active?.name ?? '—'} • txt`) +
      `<div style="padding:12px;"><pre style="white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,Menlo,Monaco,Consolas,'Courier New',monospace;margin:0;">${escapeHtml(
        active?.content ?? '',
      )}</pre></div>`
  } else {
    const raw = replaceAssetRefs(entry?.content ?? '<!doctype html><html><head></head><body></body></html>')
    const hasHead = /<head[\s>]/i.test(raw)
    const hasBody = /<body[\s>]/i.test(raw)

    let doc = raw
    if (!hasHead) {
      doc = doc.replace(/<html[^>]*>/i, (m) => `${m}\n<head></head>`)
    }
    if (!hasBody) {
      doc = doc + '\n<body></body>'
    }

    doc = doc.replace(/<\/head>/i, `<style>\n${css}\n</style>\n</head>`)
    doc = doc.replace(/<\/body>/i, `${consoleBridge}\n<script>\n${js}\n</script>\n</body>`)

    return doc
  }

  return `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <style>${css}</style>
  </head>
  <body style="margin:0; background:#fff;">
    ${consoleBridge}
    ${bodyHtml}
    <script>${js}</script>
  </body>
</html>`
}
