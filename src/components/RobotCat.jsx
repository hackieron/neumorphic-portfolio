// An original robot cat, drawn side-on and facing right. `pose` switches the
// CSS animation set; the eyes are moved from outside through --look-x/--look-y.
function RobotCat({ pose = "sit" }) {
  return (
    <svg
      className={`cat cat--${pose}`}
      width="140"
      height="110"
      viewBox="0 0 140 110"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cat-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8FCFA" />
          <stop offset="1" stopColor="#C3D2CC" />
        </linearGradient>
      </defs>

      <ellipse className="cat-shadow" cx="66" cy="106" rx="42" ry="4" />

      <g className="cat-all">
        {/* tail */}
        <g className="cat-tail">
          <path d="M30 62 C14 58 6 44 12 26" stroke="#B3C4BD" strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="12" cy="24" r="5.5" className="cat-glow" />
        </g>

        {/* back legs */}
        <rect className="cat-leg cat-leg--b1" x="32" y="78" width="11" height="24" rx="5.5" fill="#B3C4BD" />
        <rect className="cat-leg cat-leg--b2" x="46" y="78" width="11" height="24" rx="5.5" fill="#C3D2CC" />

        {/* body */}
        <rect x="24" y="52" width="74" height="34" rx="17" fill="url(#cat-shade)" stroke="#B3C4BD" strokeWidth="1.5" />
        <circle cx="60" cy="69" r="5" className="cat-glow" opacity="0.8" />

        {/* front legs: the near one reaches for the feather mid-jump */}
        <rect className="cat-leg cat-leg--f1" x="76" y="78" width="11" height="24" rx="5.5" fill="#C3D2CC" />
        <g className="cat-paw">
          <rect x="88" y="66" width="11" height="34" rx="5.5" fill="#B3C4BD" />
          <circle cx="93.5" cy="98" r="6" fill="#C3D2CC" />
        </g>

        {/* head */}
        <g className="cat-head">
          <path d="M92 32 L97 8 L111 26 Z" fill="url(#cat-shade)" stroke="#B3C4BD" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M97 25 L99 15 L105 23 Z" className="cat-glow" opacity="0.7" />
          <path d="M120 26 L133 8 L137 32 Z" fill="url(#cat-shade)" stroke="#B3C4BD" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M125 23 L131 15 L133 25 Z" className="cat-glow" opacity="0.7" />
          <rect x="88" y="22" width="50" height="42" rx="17" fill="url(#cat-shade)" stroke="#B3C4BD" strokeWidth="1.5" />
          <rect x="95" y="32" width="38" height="20" rx="10" fill="#22312D" />
          <g className="cat-eyes">
            <ellipse cx="107" cy="42" rx="3.6" ry="4.6" className="cat-eye" />
            <ellipse cx="121" cy="42" rx="3.6" ry="4.6" className="cat-eye" />
          </g>
          <path className="cat-happy" d="M103 44 q4 -6 8 0 M117 44 q4 -6 8 0" stroke="#2ED3B7" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M112 57 l2 2 l2 -2" stroke="#8FA39C" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <g stroke="#8FA39C" strokeWidth="1.3" strokeLinecap="round">
            <line x1="134" y1="54" x2="146" y2="51" />
            <line x1="134" y1="58" x2="146" y2="59" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export default RobotCat;
