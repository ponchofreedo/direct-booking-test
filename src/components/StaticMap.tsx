/**
 * MOCK static map backdrop for search results: a stylized, zoomed-out terrain/road map
 * (forest, lakes, contour lines, highways, town labels). Not a real map or real geography.
 * Shapes are drawn in a 0-100 box stretched to the panel; labels are HTML so text never distorts.
 * Positions line up with each listing's mapPin in listing.ts.
 */

const TOWNS: { name: string; x: number; y: number; major?: boolean }[] = [
  { name: 'San Bernardino', x: 14, y: 54, major: true },
  { name: 'Redlands', x: 30, y: 66, major: true },
  { name: 'Banning', x: 50, y: 66 },
  { name: 'Hemet', x: 26, y: 92, major: true },
  { name: 'Lucerne Valley', x: 70, y: 12 },
  { name: 'Hesperia', x: 20, y: 8, major: true },
  { name: 'Yucca Valley', x: 88, y: 66 },
  { name: 'Lake Arrowhead', x: 48, y: 33 },
  { name: 'Big Bear Lake', x: 78, y: 41 },
  { name: 'Idyllwild', x: 68, y: 85 },
  { name: 'Crestline', x: 22, y: 31 },
]

const SHIELDS: { label: string; x: number; y: number; interstate?: boolean }[] = [
  { label: '18', x: 32, y: 38 },
  { label: '330', x: 58, y: 54 },
  { label: '38', x: 86, y: 57 },
  { label: '10', x: 40, y: 61, interstate: true },
  { label: '15', x: 9, y: 22, interstate: true },
  { label: '243', x: 58, y: 76 },
]

export default function StaticMap() {
  return (
    <div className="bg-muted absolute inset-0" aria-hidden>
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Forest / national forest areas */}
        <path d="M8 26 C20 18 40 22 58 24 C74 22 90 28 100 30 V56 C86 54 70 52 56 54 C40 56 24 50 10 46 C4 40 4 32 8 26 Z" className="fill-accent-lime" />
        <path d="M44 70 C56 66 72 68 84 74 C90 82 86 94 76 98 C64 100 50 96 44 88 C40 80 40 74 44 70 Z" className="fill-accent-lime" />
        {/* High desert */}
        <path d="M0 0 H100 V16 C80 20 60 14 40 16 C24 18 10 14 0 16 Z" className="fill-accent-sun" />
        <path d="M76 60 C86 58 96 60 100 62 V100 H88 C86 86 80 74 76 60 Z" className="fill-accent-sun" />

        {/* Terrain contour lines around the two ranges */}
        <g className="stroke-border fill-none" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={`n${i}`} cx="60" cy="38" rx={8 + i * 7} ry={4 + i * 3.2} vectorEffect="non-scaling-stroke" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={`s${i}`} cx="66" cy="82" rx={5 + i * 6} ry={4 + i * 3.6} vectorEffect="non-scaling-stroke" />
          ))}
          {[0, 1, 2].map((i) => (
            <ellipse key={`w${i}`} cx="22" cy="36" rx={4 + i * 4} ry={3 + i * 2.4} vectorEffect="non-scaling-stroke" />
          ))}
        </g>

        {/* Lakes */}
        <path d="M44 32 C46 30 50 31 51 33 C52 35 49 37 46 36 C44 35.5 43 34 44 32 Z" className="fill-primary/40" />
        <path d="M64 42 C68 39.5 76 39 82 40 C84 41 82 43 78 43.4 C72 44 66 44.4 64 43.6 C63 43 63 42.6 64 42 Z" className="fill-primary/40" />
        <path d="M26 28 C27.5 27 29.5 27.6 29.6 29 C29.4 30.4 27.4 30.6 26.4 29.8 C25.8 29.2 25.8 28.6 26 28 Z" className="fill-primary/40" />
        <path d="M30 86 C34 84 38 85 38 88 C37 90 33 90.5 31 89.5 C29.6 88.6 29.4 87 30 86 Z" className="fill-primary/40" />

        {/* Local roads */}
        <g className="stroke-background fill-none" strokeWidth="2" vectorEffect="non-scaling-stroke">
          <path d="M14 54 L30 66 L50 66" vectorEffect="non-scaling-stroke" />
          <path d="M20 8 L30 16 L44 32" vectorEffect="non-scaling-stroke" />
          <path d="M70 12 C72 24 74 32 76 40" vectorEffect="non-scaling-stroke" />
          <path d="M26 92 C40 88 54 86 68 85" vectorEffect="non-scaling-stroke" />
          <path d="M88 66 C80 70 74 78 68 85" vectorEffect="non-scaling-stroke" />
          <path d="M36 40 C38 46 40 50 42 54" vectorEffect="non-scaling-stroke" />
        </g>

        {/* Highways: white fill with a soft outline */}
        <g className="fill-none" vectorEffect="non-scaling-stroke">
          {[
            'M14 54 C20 44 26 38 36 36 C46 34 54 40 64 42 C74 44 84 46 100 50', // 18 rim road
            'M55 44 C58 52 60 58 58 66', // 330
            'M82 43 C86 50 88 58 88 66', // 38
            'M0 60 C20 58 40 62 60 62 C76 62 90 64 100 64', // I-10
            'M6 0 C8 20 10 40 14 54 C16 70 14 86 10 100', // I-15 / 215
            'M50 66 C54 72 58 78 68 85', // 243
          ].map((d, i) => (
            <g key={i}>
              <path d={d} className="stroke-border" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path d={d} className="stroke-background" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </g>
      </svg>

      {/* Highway shields */}
      {SHIELDS.map((s) => (
        <span
          key={s.label}
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          className={
            'absolute -translate-x-1/2 -translate-y-1/2 border px-1 text-[10px] leading-4 font-bold ' +
            (s.interstate ? 'bg-teal-strong text-background rounded-sm border-transparent' : 'bg-background text-foreground rounded-full')
          }
        >
          {s.label}
        </span>
      ))}

      {/* Town labels */}
      {TOWNS.map((t) => (
        <span
          key={t.name}
          style={{ left: `${t.x}%`, top: `${t.y}%` }}
          className={
            'absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap [text-shadow:0_0_3px_white,0_0_3px_white] ' +
            (t.major ? 'text-foreground text-sm font-semibold' : 'text-muted-foreground text-xs')
          }
        >
          {t.name}
        </span>
      ))}

      {/* Zoom control (visual only) */}
      <div className="bg-background absolute top-4 right-4 flex flex-col rounded-field border text-lg leading-none font-semibold shadow-sm">
        <span className="px-3 py-2">+</span>
        <span className="border-t px-3 py-2">−</span>
      </div>
    </div>
  )
}
