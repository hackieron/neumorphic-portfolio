// An original android character drawn in SVG. `accent` colours its eyes,
// chest light and antenna; `pose` switches the CSS animation set.
function Robot({ accent = "#0F7F6C", pose = "idle", size = 96, id }) {
  const gid = `robot-shade-${id}`;
  return (
    <svg
      className={`robot robot--${pose}`}
      width={size}
      height={size * 1.25}
      viewBox="0 0 120 150"
      style={{ "--accent": accent }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8FCFA" />
          <stop offset="1" stopColor="#C3D2CC" />
        </linearGradient>
      </defs>

      <ellipse className="robot-shadow" cx="60" cy="145" rx="30" ry="4.5" />

      <g className="robot-body-group">
        {/* antenna */}
        <line x1="60" y1="24" x2="60" y2="10" stroke="#8FA39C" strokeWidth="3" strokeLinecap="round" />
        <circle className="robot-bulb" cx="60" cy="8" r="5.5" />

        {/* head */}
        <rect x="20" y="22" width="80" height="58" rx="24" fill={`url(#${gid})`} stroke="#B3C4BD" strokeWidth="1.5" />
        <circle cx="20" cy="52" r="6" fill="#C3D2CC" />
        <circle cx="100" cy="52" r="6" fill="#C3D2CC" />
        <rect x="31" y="35" width="58" height="32" rx="15" fill="#22312D" />
        <g className="robot-eyes">
          <rect x="44" y="43" width="9" height="15" rx="4.5" className="robot-eye" />
          <rect x="67" y="43" width="9" height="15" rx="4.5" className="robot-eye" />
        </g>

        {/* arms */}
        <g className="robot-arm robot-arm--left">
          <rect x="16" y="88" width="12" height="30" rx="6" fill="#C3D2CC" />
        </g>
        <g className="robot-arm robot-arm--right">
          <rect x="92" y="88" width="12" height="30" rx="6" fill="#C3D2CC" />
        </g>

        {/* torso */}
        <rect x="52" y="78" width="16" height="8" rx="3" fill="#B3C4BD" />
        <rect x="30" y="84" width="60" height="42" rx="18" fill={`url(#${gid})`} stroke="#B3C4BD" strokeWidth="1.5" />
        <circle className="robot-chest" cx="60" cy="104" r="7" />
      </g>

      {/* legs */}
      <g className="robot-leg robot-leg--left">
        <rect x="42" y="122" width="13" height="18" rx="6" fill="#B3C4BD" />
      </g>
      <g className="robot-leg robot-leg--right">
        <rect x="65" y="122" width="13" height="18" rx="6" fill="#B3C4BD" />
      </g>
    </svg>
  );
}

export default Robot;
