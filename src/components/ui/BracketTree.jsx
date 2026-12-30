import { buildBracket, TREE } from '../../lib/bracket.js'

export default function BracketTree({ count, teamAt }) {
  const { boxes, paths, championLeft } = buildBracket(count, teamAt)
  return (
    <div className="overflow-x-auto">
      <div className="relative text-ink" style={{ width: TREE.width, height: TREE.height }}>
        <svg viewBox={`0 0 ${TREE.width} ${TREE.height}`} aria-hidden="true" className="absolute inset-0 size-full fill-none stroke-vale stroke-2">
          {paths.map((d) => (
            <path key={d} d={d} pathLength="1" className="wire" />
          ))}
        </svg>
        <p className="absolute top-[calc(50%-82px)] text-center font-display text-3xl font-extrabold text-vale" style={{ left: championLeft, width: TREE.boxWidth }}>
          Juara 1
        </p>
        {boxes.map(({ tag, left, top, rows, gold }) => (
          <div
            key={tag}
            className={`absolute rounded border border-l-4 ${gold ? 'border-[#a87d00] bg-gold' : 'border-[#bcd5d9] border-l-vale bg-white'}`}
            style={{ left, top, width: TREE.boxWidth, height: TREE.boxHeight }}
          >
            <i className="absolute bottom-full left-0 font-display text-[13px] leading-snug font-semibold text-vale not-italic">{tag}</i>
            {rows.map((row, i) => (
              <span key={i} title={row.detail} className="flex h-[22px] items-center gap-1.5 overflow-hidden px-2 text-[13px] whitespace-nowrap not-first-of-type:border-t not-first-of-type:border-[#d5e6e8]">
                <b className={row.isTeam || gold ? 'font-semibold' : 'font-normal text-[#5d7a82]'}>{row.name}</b>
                {row.detail && <small className="truncate text-[11px] text-[#47656d]">{row.detail}</small>}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
