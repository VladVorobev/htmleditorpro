import type { TheoryBlock } from '../../data/learnCurriculumTypes'

export function LearnTheory({ blocks }: { blocks: TheoryBlock[] }) {
  return (
    <div className="learnTheory">
      {blocks.map((b, i) => {
        if (b.type === 'chapter') {
          return (
            <p key={i} className="learnChapter">
              {b.text}
            </p>
          )
        }
        if (b.type === 'h2') {
          return (
            <h2 key={i} className="learnTheoryH2">
              {b.text}
            </h2>
          )
        }
        if (b.type === 'h3') {
          return (
            <h3 key={i} className="learnTheoryH3">
              {b.text}
            </h3>
          )
        }
        if (b.type === 'p') {
          return (
            <p key={i} className="learnTheoryP">
              {b.text}
            </p>
          )
        }
        if (b.type === 'ul') {
          return (
            <ul key={i} className="learnTheoryUl">
              {b.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          )
        }
        if (b.type === 'protip') {
          return (
            <aside key={i} className="learnProTip" aria-label="Pro Tip">
              <span className="learnProTipBadge">Pro Tip</span>
              <p>{b.text}</p>
            </aside>
          )
        }
        if (b.type === 'selfcheck') {
          return (
            <aside key={i} className="learnSelfCheck" aria-label="Задание для самопроверки">
              <span className="learnSelfCheckBadge">Задание для самопроверки</span>
              <ul className="learnSelfCheckUl">
                {b.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </aside>
          )
        }
        return null
      })}
    </div>
  )
}
