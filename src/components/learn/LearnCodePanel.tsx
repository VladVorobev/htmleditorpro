import { Editor as MonacoEditor } from '@monaco-editor/react'
import { useProjectStore } from '../../store/projectStore'

type LearnCodePanelProps = {
  code: string
  language: 'html' | 'css' | 'javascript'
}

export function LearnCodePanel({ code, language }: LearnCodePanelProps) {
  const appTheme = useProjectStore((s) => s.appTheme)
  const monacoTheme = appTheme === 'light' ? 'vs-light' : 'vs-dark'

  return (
    <div className="learnCodePanel">
      <div className="learnCodePanelHead">
        <span className="learnCodePanelDot" />
        <span className="learnCodePanelDot" />
        <span className="learnCodePanelDot" />
        <span className="learnCodePanelLabel">example</span>
      </div>
      <div className="learnMonacoWrap">
        <MonacoEditor
          height="360px"
          language={language}
          theme={monacoTheme}
          value={code}
          options={{
            readOnly: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            fontSize: 13,
            lineNumbers: 'on',
            wordWrap: 'on',
            padding: { top: 12, bottom: 12 },
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  )
}
