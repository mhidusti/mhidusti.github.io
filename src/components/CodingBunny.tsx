/* ────────────────────────────────────────────────────────────────
   CodingBunny – a cute, animated "programmer bunny" card.
   Pure SVG + CSS (no images, no extra packages).
   Bunny with glasses peeks over a laptop, paws tap the keys, ears
   wiggle, eyes blink, code types itself on the screen, a speech
   bubble pops "hello, world!", symbols float around. Hover = hop.
   Put it in the footer:  <CodingBunny />
   ──────────────────────────────────────────────────────────────── */

const STYLE = `
.bn-card{background:
  radial-gradient(120% 90% at 50% 0%, rgba(138,61,255,.35), transparent 60%),
  radial-gradient(90% 70% at 100% 100%, rgba(255,42,61,.22), transparent 65%),
  rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.14);
  box-shadow:0 30px 80px -30px rgba(138,61,255,.6), inset 0 1px 0 rgba(255,255,255,.12);}
.bn-fb{transform-box:fill-box}
.bn-bob{animation:bn-bob 3.2s ease-in-out infinite}
.bn-card:hover .bn-hop{animation:bn-hop .6s cubic-bezier(.3,.9,.4,1)}
.bn-earL{transform-box:fill-box;transform-origin:50% 100%;animation:bn-earL 4.5s ease-in-out infinite}
.bn-earR{transform-box:fill-box;transform-origin:50% 100%;animation:bn-earR 5.5s ease-in-out infinite .6s}
.bn-eye{transform-box:fill-box;transform-origin:center;animation:bn-blink 4s infinite}
.bn-pawL{animation:bn-tap .5s ease-in-out infinite}
.bn-pawR{animation:bn-tap .5s ease-in-out infinite .25s}
.bn-line{transform-box:fill-box;transform-origin:left center;animation:bn-type 6s ease-in-out infinite}
.bn-cursor{animation:bn-caret 1s steps(2) infinite}
.bn-bubble{transform-box:fill-box;transform-origin:0% 100%;animation:bn-pop 6s ease-in-out infinite}
.bn-f1{animation:bn-float 4s ease-in-out infinite}
.bn-f2{animation:bn-float 5s ease-in-out infinite 1s}
.bn-f3{animation:bn-float 4.5s ease-in-out infinite .5s}
.bn-bar{transform-origin:left center;animation:bn-load 3.5s ease-in-out infinite}
@keyframes bn-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes bn-hop{0%{transform:translateY(0)}40%{transform:translateY(-22px)}100%{transform:translateY(0)}}
@keyframes bn-earL{0%,70%,100%{transform:rotate(0)}78%{transform:rotate(-9deg)}86%{transform:rotate(3deg)}93%{transform:rotate(-4deg)}}
@keyframes bn-earR{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(8deg)}80%{transform:rotate(-2deg)}90%{transform:rotate(4deg)}}
@keyframes bn-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes bn-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}
@keyframes bn-type{0%{transform:scaleX(0)}18%,78%{transform:scaleX(1)}92%,100%{transform:scaleX(0)}}
@keyframes bn-caret{0%{opacity:1}50%{opacity:0}}
@keyframes bn-pop{0%,8%{transform:scale(0);opacity:0}16%{transform:scale(1.12);opacity:1}22%,70%{transform:scale(1);opacity:1}80%,100%{transform:scale(0);opacity:0}}
@keyframes bn-float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(6deg)}}
@keyframes bn-load{0%{transform:scaleX(.05)}70%{transform:scaleX(1)}100%{transform:scaleX(1)}}
@media (prefers-reduced-motion: reduce){
  .bn-bob,.bn-earL,.bn-earR,.bn-eye,.bn-pawL,.bn-pawR,.bn-line,.bn-cursor,.bn-bubble,.bn-f1,.bn-f2,.bn-f3,.bn-bar{animation:none !important}
  .bn-bubble{opacity:1}
}
`;

export default function CodingBunny({ className = '' }: { className?: string }) {
  return (
    <div className={`bn-card group relative overflow-hidden rounded-[2rem] p-5 sm:rounded-[2.5rem] sm:p-7 ${className}`}>
      <style>{STYLE}</style>

      {/* soft glow behind the bunny */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(138,61,255,.55), transparent 70%)' }}
      />

      <svg
        viewBox="0 -10 320 310"
        role="img"
        aria-label="A cute bunny with glasses typing code on a laptop"
        className="relative mx-auto block w-full max-w-[420px]"
      >
        <defs>
          <linearGradient id="bn-fur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#efe6ff" />
          </linearGradient>
          <linearGradient id="bn-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#17102b" />
            <stop offset="1" stopColor="#0d0916" />
          </linearGradient>
        </defs>

        {/* floating code symbols */}
        <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontWeight="700">
          <text className="bn-f1" x="22" y="92" fontSize="22" fill="#b79bff">{'</>'}</text>
          <text className="bn-f2" x="40" y="38" fontSize="22" fill="#ff5c6e">;</text>
          <text className="bn-f3" x="14" y="140" fontSize="16" fill="#ffffff" opacity=".55">{'{ }'}</text>
          <text className="bn-f2" x="290" y="150" fontSize="18" fill="#ffffff" opacity=".5">01</text>
        </g>

        {/* speech bubble */}
        <g className="bn-bubble">
          <rect x="214" y="22" width="98" height="34" rx="17" fill="#ffffff" />
          <path d="M226 54 l-10 12 l20 -8z" fill="#ffffff" />
          <text
            x="263"
            y="44"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fill="#2a1a52"
          >
            hello, world!
          </text>
        </g>

        {/* bunny (hops on card hover) */}
        <g className="bn-hop">
          <g className="bn-bob">
            {/* ears */}
            <g className="bn-earL">
              <ellipse cx="130" cy="46" rx="16" ry="46" fill="url(#bn-fur)" transform="rotate(-10 130 46)" />
              <ellipse cx="130" cy="50" rx="7.5" ry="31" fill="#ffb3c7" transform="rotate(-10 130 50)" />
            </g>
            <g className="bn-earR">
              <ellipse cx="190" cy="46" rx="16" ry="46" fill="url(#bn-fur)" transform="rotate(10 190 46)" />
              <ellipse cx="190" cy="50" rx="7.5" ry="31" fill="#ffb3c7" transform="rotate(10 190 50)" />
            </g>

            {/* head */}
            <ellipse cx="160" cy="108" rx="52" ry="44" fill="url(#bn-fur)" />

            {/* cheeks */}
            <ellipse cx="120" cy="122" rx="9" ry="5.5" fill="#ffb3c7" opacity=".7" />
            <ellipse cx="200" cy="122" rx="9" ry="5.5" fill="#ffb3c7" opacity=".7" />

            {/* eyes */}
            <g>
              <ellipse className="bn-eye" cx="139" cy="106" rx="5.5" ry="6.5" fill="#1b1030" />
              <ellipse className="bn-eye" cx="181" cy="106" rx="5.5" ry="6.5" fill="#1b1030" />
              <circle cx="141" cy="103.5" r="1.9" fill="#fff" />
              <circle cx="183" cy="103.5" r="1.9" fill="#fff" />
            </g>

            {/* glasses */}
            <circle cx="139" cy="106" r="17" fill="rgba(138,61,255,.14)" stroke="#8a3dff" strokeWidth="3.2" />
            <circle cx="181" cy="106" r="17" fill="rgba(138,61,255,.14)" stroke="#8a3dff" strokeWidth="3.2" />
            <path d="M156 104 q4 -4 8 0" fill="none" stroke="#8a3dff" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M122 100 l-8 -3 M198 100 l8 -3" stroke="#8a3dff" strokeWidth="3" strokeLinecap="round" />

            {/* nose + mouth */}
            <ellipse cx="160" cy="122" rx="5" ry="3.6" fill="#ff6b9a" />
            <path
              d="M160 125.5 v3.5 M160 129 q-5 5 -10 1 M160 129 q5 5 10 1"
              fill="none"
              stroke="#c9708f"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* whiskers */}
            <path
              d="M118 128 l-16 -3 M118 133 l-16 3 M202 128 l16 -3 M202 133 l16 3"
              stroke="#c7b8ea"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* laptop – screen */}
        <rect x="50" y="152" width="220" height="122" rx="12" fill="#2a2240" />
        <rect x="57" y="159" width="206" height="108" rx="8" fill="url(#bn-screen)" />
        {/* window dots */}
        <circle cx="70" cy="171" r="3" fill="#ff5f57" />
        <circle cx="81" cy="171" r="3" fill="#febc2e" />
        <circle cx="92" cy="171" r="3" fill="#28c840" />
        {/* typing lines */}
        <rect className="bn-line" x="70" y="186" width="70" height="7" rx="3.5" fill="#b79bff" />
        <rect className="bn-line" style={{ animationDelay: '.25s' }} x="84" y="200" width="110" height="7" rx="3.5" fill="#ff5c6e" />
        <rect className="bn-line" style={{ animationDelay: '.5s' }} x="84" y="214" width="84" height="7" rx="3.5" fill="#5eead4" />
        <rect className="bn-line" style={{ animationDelay: '.75s' }} x="84" y="228" width="128" height="7" rx="3.5" fill="#b79bff" />
        <rect className="bn-line" style={{ animationDelay: '1s' }} x="70" y="242" width="46" height="7" rx="3.5" fill="#ffd166" />
        <rect className="bn-cursor" x="122" y="241" width="5" height="10" rx="1.5" fill="#ffffff" />

        {/* laptop – base */}
        <path d="M30 274 h260 l-10 14 a6 6 0 0 1 -5 3 h-230 a6 6 0 0 1 -5 -3z" fill="#3a2f5c" />
        <rect x="132" y="274" width="56" height="5" rx="2.5" fill="#241b3f" />

        {/* paws tapping on the screen edge */}
        <g>
          <g className="bn-pawL">
            <ellipse cx="124" cy="152" rx="15" ry="10.5" fill="url(#bn-fur)" stroke="#e3d6ff" strokeWidth="1.5" />
            <circle cx="124" cy="152" r="3" fill="#ffb3c7" />
          </g>
          <g className="bn-pawR">
            <ellipse cx="196" cy="152" rx="15" ry="10.5" fill="url(#bn-fur)" stroke="#e3d6ff" strokeWidth="1.5" />
            <circle cx="196" cy="152" r="3" fill="#ffb3c7" />
          </g>
        </g>
      </svg>

      {/* caption + fake progress bar */}
      <div className="relative mt-3 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/70">Compiling cuteness…</p>
        <div className="mx-auto mt-3 h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="bn-bar h-full w-full rounded-full" style={{ background: 'linear-gradient(90deg,#8a3dff,#ff2a3d)' }} />
        </div>
      </div>
    </div>
  );
}
