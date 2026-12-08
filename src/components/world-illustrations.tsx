/* Original, theme-inspired illustrations. Replace any of them later with an
   uploaded image by passing `src` to CharacterArt or GadgetArt. */
type Tone = "blue" | "pink" | "orange" | "mint";
const faces: Record<string, { skin: string; hair: string; body: string; extra?: React.ReactNode }> = {
  Doraemon: { skin: "#fff", hair: "#3aa0e0", body: "#3aa0e0" },
  Nobita: { skin: "#fde3c8", hair: "#2b2b3a", body: "#f6c945" },
  Shizuka: { skin: "#fde3c8", hair: "#5a3a2e", body: "#f49ac1" },
  Gian: { skin: "#f3cfa8", hair: "#2b2b3a", body: "#f39a3d" },
  Suneo: { skin: "#fde3c8", hair: "#2b2b3a", body: "#5cc9a7" },
};
export function CharacterArt({ name, src, className = "" }: { name: string; src?: string; className?: string }) {
  const alt = `Original illustration inspired by ${name}`;
  if (src) return <img src={src} alt={alt} className={`character-art ${className}`} loading="lazy" />;
  const f = faces[name] ?? faces["Nobita"]!;
  const robot = name === "Doraemon";
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={alt} className={`character-art ${className}`}>
      <circle cx="60" cy="112" r="34" fill={f.body} />
      {robot ? (
        <>
          <circle cx="60" cy="56" r="40" fill={f.hair} />
          <ellipse cx="60" cy="64" rx="31" ry="28" fill="#fff" />
          <ellipse cx="51" cy="40" rx="9" ry="11" fill="#fff" stroke="#1f2a44" strokeWidth="1.5" />
          <ellipse cx="69" cy="40" rx="9" ry="11" fill="#fff" stroke="#1f2a44" strokeWidth="1.5" />
          <circle cx="54" cy="43" r="2.6" fill="#1f2a44" /><circle cx="66" cy="43" r="2.6" fill="#1f2a44" />
          <circle cx="60" cy="53" r="5" fill="#e8483f" />
          <path d="M60 58v14M42 74q18 14 36 0" stroke="#1f2a44" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <rect x="34" y="92" width="52" height="6" rx="3" fill="#e8483f" />
          <circle cx="60" cy="101" r="6" fill="#f6c945" stroke="#1f2a44" strokeWidth="1" />
        </>
      ) : (
        <>
          <circle cx="60" cy="58" r="32" fill={f.skin} />
          {name === "Shizuka" && <><circle cx="28" cy="52" r="11" fill={f.hair} /><circle cx="92" cy="52" r="11" fill={f.hair} /></>}
          <path d={name === "Suneo" ? "M26 50q10-34 50-30l22-8-8 16q6 8 4 20q-30-14-68 2z" : name === "Gian" ? "M28 48q4-28 32-28t32 28q-30-12-64 0z" : "M28 50q2-30 32-30t32 30q-16-10-32-8t-32 8z"} fill={f.hair} />
          {name === "Nobita" ? (
            <g fill="none" stroke="#1f2a44" strokeWidth="2.2"><circle cx="48" cy="58" r="8" /><circle cx="72" cy="58" r="8" /><path d="M56 58h8" /></g>
          ) : (
            <><circle cx="48" cy="58" r="3" fill="#1f2a44" /><circle cx="72" cy="58" r="3" fill="#1f2a44" /></>
          )}
          <circle cx="40" cy="70" r="5" fill="#f49ac1" opacity=".45" /><circle cx="80" cy="70" r="5" fill="#f49ac1" opacity=".45" />
          <path d={name === "Gian" ? "M50 76q10 6 20 0" : "M52 74q8 7 16 0"} stroke="#1f2a44" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
export function GadgetArt({ name, tone, src }: { name: string; tone?: Tone; src?: string }) {
  const alt = `Original illustration of the ${name}`;
  if (src) return <img src={src} alt={alt} className="gadget-art" loading="lazy" />;
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={alt} className={`gadget-art tone-${tone ?? "blue"}`}>
      {name === "Anywhere Door" && (
        <>
          <rect x="34" y="14" width="52" height="92" rx="4" fill="#f49ac1" stroke="#c9578e" strokeWidth="3" />
          <rect x="42" y="22" width="36" height="76" rx="2" fill="none" stroke="#fff" strokeWidth="2" opacity=".6" />
          <circle cx="74" cy="62" r="4" fill="#f6c945" />
          <rect x="24" y="104" width="72" height="6" rx="3" fill="#c9578e" />
        </>
      )}
      {name === "Take-copter" && (
        <>
          <ellipse cx="60" cy="34" rx="46" ry="6" fill="#3aa0e0" />
          <rect x="57" y="34" width="6" height="34" fill="#9aa7bd" />
          <path d="M36 92a24 24 0 0 1 48 0z" fill="#f6c945" />
          <circle cx="60" cy="68" r="6" fill="#3aa0e0" />
        </>
      )}
      {name === "Time Machine" && (
        <>
          <rect x="16" y="66" width="88" height="20" rx="10" fill="#5cc9a7" />
          <rect x="30" y="40" width="22" height="28" rx="4" fill="#9aa7bd" />
          <circle cx="78" cy="48" r="18" fill="#fff" stroke="#3aa0e0" strokeWidth="4" />
          <path d="M78 38v10l7 5" stroke="#1f2a44" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M20 96q20 10 40 0t40 0" stroke="#b9a8f0" strokeWidth="3" fill="none" />
        </>
      )}
    </svg>
  );
}
