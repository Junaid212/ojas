/**
 * Traditional Ayurvedic wooden mortar & pestle — drawn as two layers so the leaves can sit INSIDE it:
 *   back layer  (z-1): ground shadow, pestle, far rim, cavity
 *   [leaf layer (z-2) is rendered by <LeafStage/> between the two]
 *   front layer (z-3): body + near rim lip, which hides the leaf stems
 * The invisible [data-bowl] box marks the mortar's opening — the leaves' landing zone.
 */

const VB = { x: 0, y: -60, w: 600, h: 580 };
// opening: ellipse centred (300,170), rx 205, ry 50
const bowlBox = {
  left: ((300 - 205 - VB.x) / VB.w) * 100,
  top: ((170 - 50 - VB.y) / VB.h) * 100,
  width: ((205 * 2) / VB.w) * 100,
  height: ((50 * 2) / VB.h) * 100,
};

const viewBox = `${VB.x} ${VB.y} ${VB.w} ${VB.h}`;

export function MortarScene({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[600/580] w-full ${className}`}>
      {/* ───── back ───── */}
      <svg data-mortar viewBox={viewBox} className="absolute inset-0 z-[1] h-full w-full" aria-hidden focusable="false">
        <defs>
          <radialGradient id="m-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#020a06" stopOpacity=".7" />
            <stop offset="1" stopColor="#020a06" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="m-pestle" x1="0" x2="1">
            <stop offset="0" stopColor="#3a2616" />
            <stop offset=".35" stopColor="#8a5c3a" />
            <stop offset=".7" stopColor="#5a3b24" />
            <stop offset="1" stopColor="#2a1a0f" />
          </linearGradient>
          <linearGradient id="m-rim-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7d5636" />
            <stop offset="1" stopColor="#4a301d" />
          </linearGradient>
          <radialGradient id="m-cavity" cx="50%" cy="38%" r="70%">
            <stop offset="0" stopColor="#26180e" />
            <stop offset=".7" stopColor="#1a0f08" />
            <stop offset="1" stopColor="#331f12" />
          </radialGradient>
        </defs>

        <ellipse cx="300" cy="494" rx="270" ry="34" fill="url(#m-shadow)" />

        {/* far rim + cavity */}
        <ellipse cx="300" cy="170" rx="245" ry="68" fill="url(#m-rim-back)" />
        <ellipse cx="300" cy="172" rx="205" ry="50" fill="url(#m-cavity)" />
        <ellipse cx="300" cy="172" rx="205" ry="50" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="6" />

        {/* pestle, leaning in the mortar */}
        <g transform="translate(420 118) rotate(21)">
          <path
            d="M-25 -122 Q0 -152 25 -122 L31 -62 Q36 40 21 120 L-21 120 Q-36 40 -31 -62 Z"
            fill="url(#m-pestle)"
          />
          <path d="M-14 -118 Q-20 0 -10 110" stroke="#c89a6a" strokeOpacity=".22" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="0" cy="-124" rx="25" ry="9" fill="#a06f47" opacity=".5" />
          <path d="M-31 -62 Q0 -52 31 -62" stroke="#b59a64" strokeOpacity=".55" strokeWidth="3" fill="none" />
        </g>
      </svg>

      {/* landing zone for the leaves */}
      <div
        data-bowl
        aria-hidden
        className="pointer-events-none absolute"
        style={{ left: `${bowlBox.left}%`, top: `${bowlBox.top}%`, width: `${bowlBox.width}%`, height: `${bowlBox.height}%` }}
      />

      {/* ───── front ───── */}
      <svg data-mortar viewBox={viewBox} className="absolute inset-0 z-[3] h-full w-full" aria-hidden focusable="false">
        <defs>
          <linearGradient id="m-body" x1="0" x2="1">
            <stop offset="0" stopColor="#24160d" />
            <stop offset=".3" stopColor="#7a5236" />
            <stop offset=".55" stopColor="#5b3b25" />
            <stop offset="1" stopColor="#1f130b" />
          </linearGradient>
          <radialGradient id="m-hi" cx="30%" cy="30%" r="55%">
            <stop offset="0" stopColor="#f0c9a0" stopOpacity=".28" />
            <stop offset="1" stopColor="#f0c9a0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="m-lip" x1="0" x2="1">
            <stop offset="0" stopColor="#6b4529" />
            <stop offset=".35" stopColor="#a47446" />
            <stop offset=".75" stopColor="#744c2d" />
            <stop offset="1" stopColor="#4a2f1b" />
          </linearGradient>
          <linearGradient id="m-foot" x1="0" x2="1">
            <stop offset="0" stopColor="#1c110a" />
            <stop offset=".4" stopColor="#4d3220" />
            <stop offset="1" stopColor="#170d07" />
          </linearGradient>
          <linearGradient id="m-brass" x1="0" x2="1">
            <stop offset="0" stopColor="#7d6638" />
            <stop offset=".5" stopColor="#d3b87a" />
            <stop offset="1" stopColor="#7d6638" />
          </linearGradient>
        </defs>

        {/* foot */}
        <path d="M196 452 Q300 480 404 452 L412 482 Q300 514 188 482 Z" fill="url(#m-foot)" />
        {/* body */}
        <path
          d="M55 170 A245 68 0 0 0 545 170 C546 300 478 424 404 458 Q300 484 196 458 C122 424 54 300 55 170 Z"
          fill="url(#m-body)"
        />
        <path
          d="M55 170 A245 68 0 0 0 545 170 C546 300 478 424 404 458 Q300 484 196 458 C122 424 54 300 55 170 Z"
          fill="url(#m-hi)"
        />
        {/* wood grain */}
        <g fill="none" stroke="#1a0f08" strokeOpacity=".22" strokeWidth="1.4" strokeLinecap="round">
          <path d="M120 250 Q200 300 300 306 Q400 300 480 250" />
          <path d="M104 214 Q200 262 300 268 Q400 262 496 214" />
          <path d="M150 330 Q220 372 300 376 Q380 372 450 330" />
          <path d="M190 392 Q250 420 300 422 Q350 420 410 392" />
        </g>
        {/* brass band */}
        <path d="M66 262 Q300 346 534 262" fill="none" stroke="url(#m-brass)" strokeWidth="5" strokeLinecap="round" opacity=".85" />
        <path d="M66 266 Q300 351 534 266" fill="none" stroke="#000" strokeWidth="1.5" strokeOpacity=".3" />

        {/* near rim lip — top surface between the opening's front edge and the outer edge */}
        <path d="M55 170 A245 68 0 0 0 545 170 L505 170 A205 50 0 0 1 95 170 Z" fill="url(#m-lip)" />
        <path d="M95 170 A205 50 0 0 0 505 170" fill="none" stroke="#e1b98a" strokeOpacity=".3" strokeWidth="2" />
        <path d="M55 170 A245 68 0 0 0 545 170" fill="none" stroke="#0e0804" strokeOpacity=".35" strokeWidth="2" />
      </svg>
    </div>
  );
}
