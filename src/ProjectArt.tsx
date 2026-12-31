// Small illustrative product mockups, independent of the projects' live data.
function Workspace({ dashboard }: { dashboard: boolean }) {
  const accent = dashboard ? '#0c9489' : '#5364ef'
  return (
    <g>
      <rect width="400" height="240" fill="#f7f9fd" />
      <rect width="84" height="240" fill={dashboard ? '#112f39' : '#182147'} />
      <path d="M11 18l6-6 6 6-6 6Z" fill={accent} />
      <text x="26" y="21" fontSize="9" fill="white" fontWeight="700">
        {dashboard ? 'Dashboard' : 'WorkSync'}
      </text>
      {['Overview', 'Projects', 'Team', 'Activity', 'Settings'].map((item, i) => (
        <g key={item} transform={'translate(9 ' + (42 + i * 24) + ')'}>
          {!i && <rect width="66" height="18" rx="4" fill={accent} />}
          <rect x="6" y="6" width="6" height="6" rx="1" stroke="#fff" fill="none" />
          <text x="18" y="12" fontSize="7" fill="#fff">
            {item}
          </text>
        </g>
      ))}
      <text x="103" y="30" fontWeight="800" fontSize="13">
        {dashboard ? 'User overview' : 'Team workspace'}
      </text>
      <circle cx="370" cy="26" r="10" fill={accent} />
      <text x="364" y="29" fontSize="7" fill="#fff">
        MA
      </text>
      {['Total', 'Active', 'Pending'].map((label, i) => (
        <g key={label} transform={'translate(' + (103 + i * 95) + ' 46)'}>
          <rect width="87" height="54" rx="6" fill="#fff" stroke="#edf0f9" />
          <text x="8" y="16" fontSize="8" fill="#657085">
            {label} {dashboard ? 'users' : 'tasks'}
          </text>
          <text x="8" y="39" fontSize="15" fontWeight="800">
            {[128, 96, 32][i]}
          </text>
          <circle cx="68" cy="33" r="11" fill="none" stroke="#eef2f9" strokeWidth="4" />
          <circle
            cx="68"
            cy="33"
            r="11"
            fill="none"
            stroke={[accent, '#36c6a7', '#ffbb53'][i]}
            strokeDasharray={55 - i * 14 + ' 70'}
            strokeWidth="4"
          />
        </g>
      ))}
      <rect x="103" y="112" width="277" height="130" rx="6" fill="white" />
      <text x="116" y="133" fontWeight="700" fontSize="9">
        {dashboard ? 'User activity' : 'Task progress'}
      </text>
      {[150, 170, 190, 210].map((y) => (
        <path key={y} stroke="#ebf0fa" d={'M115 ' + y + 'h250'} />
      ))}
      {dashboard ? (
        <path
          d="M116 201Q141 201 158 185T200 179T237 174T278 159T320 164T366 146"
          fill="none"
          stroke={accent}
          strokeWidth="4"
        />
      ) : (
        [22, 43, 31, 52, 39, 57, 46, 68, 52, 40, 59, 70].map((h, i) => (
          <rect
            key={i}
            x={120 + i * 21}
            y={218 - h}
            height={h}
            width="12"
            rx="3"
            fill={i % 3 ? accent : '#abbaff'}
          />
        ))
      )}
    </g>
  )
}

function Risk() {
  return (
    <g>
      <rect width="400" height="240" fill="#130f29" />
      <text x="20" y="26" fontSize="14" fontWeight="800" fill="white">
        Caisro
      </text>
      <text x="154" y="24" fontSize="7" fill="#eee5ff">
        Platform　　 Solutions　　 Resources
      </text>
      <rect x="316" y="12" width="62" height="17" rx="8" fill="#8654ff" />
      <text x="329" y="23" fontSize="7" fill="#fff">
        Get started
      </text>
      <text x="20" y="99" fontSize="27" fill="#fff" fontWeight="800">
        Human Risk
        <tspan x="20" dy="31" fill="#b892ff">
          Intelligence
        </tspan>
      </text>
      <rect x="20" y="158" width="89" height="24" rx="12" fill="white" />
      <text x="36" y="174" fontSize="9" fontWeight="700">
        Book a demo
      </text>
      {Array.from({ length: 34 }, (_, i) => (
        <ellipse
          key={i}
          cx="292"
          cy="135"
          rx="80"
          ry="36"
          fill="none"
          transform={'rotate(' + i * 6 + ' 292 135)'}
          stroke={i % 4 ? '#9860ff' : '#e3ccff'}
          strokeWidth="1.2"
        />
      ))}
    </g>
  )
}

export function ProjectArt({ id }: { id: string }) {
  return (
    <span className={'art grid w-full aspect-[1.43] items-end justify-items-center overflow-hidden rounded-[20px] ' + id} aria-hidden="true">
      <svg viewBox="0 0 400 240">
        {id === 'caisro' ? <Risk /> : <Workspace dashboard={id === 'dashboard'} />}
      </svg>
    </span>
  )
}
