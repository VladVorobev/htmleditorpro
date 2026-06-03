import { useMemo } from 'react'
import { useProjectStore } from '../store/projectStore'

export function ProblemsPanel() {
  const diagnostics = useProjectStore((s) => s.diagnostics)
  const runtimeDiagnostics = useProjectStore((s) => s.runtimeDiagnostics)
  const problemsFilter = useProjectStore((s) => s.problemsFilter)
  const setProblemsFilter = useProjectStore((s) => s.setProblemsFilter)
  const nodes = useProjectStore((s) => s.nodes)

  const filteredDiags = useMemo(() => {
    const allDiags = [...diagnostics, ...runtimeDiagnostics]
    return allDiags.filter((d) => (problemsFilter === 'all' ? true : d.severity === problemsFilter))
  }, [diagnostics, runtimeDiagnostics, problemsFilter])

  return (
    <div className="problems">
      <div className="panelHeader">
        <div className="panelTitle">Problems</div>
        <div className="panelActions">
          <button
            className={'btn ' + (problemsFilter === 'all' ? 'btnPrimary' : '')}
            onClick={() => setProblemsFilter('all')}
          >
            All
          </button>
          <button
            className={'btn ' + (problemsFilter === 'error' ? 'btnPrimary' : '')}
            onClick={() => setProblemsFilter('error')}
          >
            Errors
          </button>
          <button
            className={'btn ' + (problemsFilter === 'warning' ? 'btnPrimary' : '')}
            onClick={() => setProblemsFilter('warning')}
          >
            Warnings
          </button>
          <button
            className={'btn ' + (problemsFilter === 'info' ? 'btnPrimary' : '')}
            onClick={() => setProblemsFilter('info')}
          >
            Info
          </button>
        </div>
      </div>
      <div className="problemsBody">
        {filteredDiags.map((d) => (
          <div key={d.id} className="problem">
            <div
              className={
                'sev ' +
                (d.severity === 'error' ? 'sevError' : d.severity === 'warning' ? 'sevWarn' : 'sevInfo')
              }
            >
              {d.severity.toUpperCase()}
            </div>
            <div className="problemMsg">{d.message}</div>
            <div className="problemMeta">
              <div>File: {nodes.find((n) => n.id === d.fileId)?.name ?? '—'}</div>
              <div>
                Pos: {d.line}:{d.column}
              </div>
              <div>Source: {d.source}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
