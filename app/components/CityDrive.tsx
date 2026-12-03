// Latar bergerak: matahari terbenam, kota neon, jalan, dan mobil. Semuanya SVG dan CSS.

// Gedung: [lebar, tinggi]. Jumlah lebarnya = lebar satu ubin (1200).
const far = [[90, 120], [60, 170], [110, 90], [70, 150], [100, 110], [50, 190], [120, 100], [80, 160], [90, 80], [70, 140], [110, 120], [60, 180], [100, 100], [90, 130]];
const near = [[120, 70], [80, 120], [140, 50], [90, 100], [110, 60], [70, 130], [150, 80], [100, 55], [130, 95], [90, 65], [120, 110]];

// Satu ubin kota digambar dua kali berdampingan lalu digeser, sehingga tidak putus.
function Skyline({ buildings, fill, edge, speed, className }: { buildings: number[][]; fill: string; edge: string; speed: string; className: string }) {
  const placed = buildings.map(([w, h], i) => ({ x: buildings.slice(0, i).reduce((sum, [width]) => sum + width, 0), w, h }));

  return (
    <div className={`scroll-left absolute left-0 flex w-[600%] md:w-[200%] ${className}`} style={{ animationDuration: speed }}>
      {[0, 1].map((copy) => (
        <svg key={copy} viewBox="0 0 1200 200" preserveAspectRatio="none" className="h-full w-1/2">
          {/* Blur ada di dalam gambar, sehingga tidak dihitung ulang saat digeser. */}
          <filter id="soft">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
          <g filter="url(#soft)">
          {placed.map(({ x, w, h }) => (
            <g key={x}>
              <rect x={x} y={200 - h} width={w - 6} height={h} fill={fill} />
              <rect x={x} y={200 - h} width={w - 6} height="2" fill={edge} />
              {/* Jendela menyala. */}
              {Array.from({ length: Math.floor(h / 28) }, (_, row) => (
                <rect key={row} x={x + 10 + ((row * 17) % (w - 40))} y={212 - h + row * 24} width="14" height="4" fill={edge} opacity="0.7" />
              ))}
            </g>
          ))}
          </g>
        </svg>
      ))}
    </div>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g>
      <circle cx={x} cy="70" r="17" fill="#07060f" stroke="var(--accent-2)" strokeWidth="2.5" />
      <g className="car-wheel">
        <circle cx={x} cy="70" r="9" fill="none" stroke="var(--accent-2)" strokeWidth="1" />
        <path d={`M${x - 9} 70h18M${x} 61v18`} stroke="var(--accent-2)" strokeWidth="2" />
      </g>
    </g>
  );
}

export default function CityDrive({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={`offscreen-skip pointer-events-none overflow-hidden ${className}`}>
      {/* Pemandangan jauh dibuat buram agar teks di depannya mudah dibaca. */}
      <div className="absolute inset-0">
        {/* Langit senja. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_5%,#1d0b3a_40%,#5b1456_65%,#b8306a_80%,var(--background)_80.1%)]" />

        {/* Matahari bergaris. */}
        <div className="absolute bottom-[20%] left-[62%] aspect-square h-[46%] -translate-x-1/2 blur-[3px] rounded-full bg-[linear-gradient(to_bottom,#ffd166,#ff7a45_45%,#ff2a8a)] shadow-[0_0_90px_10px_rgb(255_42_138/0.45)] [mask-image:linear-gradient(to_bottom,black_52%,transparent_52%_55%,black_55%_62%,transparent_62%_66%,black_66%_72%,transparent_72%_77%,black_77%_83%,transparent_83%_89%,black_89%)]" />

        {/* Gedung jauh bergerak pelan, gedung dekat lebih cepat. */}
        <Skyline buildings={far} fill="#2a1250" edge="#ff2a8a" speed="60s" className="bottom-[20%] h-[34%]" />
        <Skyline buildings={near} fill="#0f0b22" edge="#00e5ff" speed="28s" className="bottom-[20%] h-[24%]" />
      </div>

      {/* Jalan dengan garis tepi neon dan marka yang berlari. */}
      <div className="absolute inset-x-0 bottom-0 h-[20%] border-t-2 border-accent-2 bg-[#0b0916] shadow-[0_-4px_20px_-4px] shadow-accent-2">
        <div className="road-lines absolute -right-24 left-0 top-[68%] h-1" />
      </div>

      {/* Mobil. */}
      <div className="car absolute bottom-[7%] left-[45%] w-28 md:left-[58%] md:w-60">
        <svg viewBox="0 0 220 90" className="w-full overflow-visible">
          <ellipse cx="108" cy="87" rx="100" ry="4" fill="var(--accent)" opacity="0.45" />
          {/* Cahaya lampu depan. */}
          <path d="M206 54 L330 40 L330 82 Z" fill="url(#beam)" />
          <defs>
            <linearGradient id="beam">
              <stop offset="0" stopColor="#fff3b0" stopOpacity="0.55" />
              <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M8 70 L10 48 L46 42 L76 22 L132 22 L164 44 L204 50 L212 60 L210 70 Z" fill="#171230" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M60 41 L80 27 L104 27 L104 41 Z M110 27 L130 27 L151 42 L110 42 Z" fill="var(--accent-2)" opacity="0.55" />
          <path d="M14 58 H200" stroke="var(--accent-2)" strokeWidth="1.5" />
          <rect x="8" y="50" width="7" height="8" fill="#ff3b3b" />
          <rect x="200" y="52" width="9" height="6" fill="#fff3b0" />
          <Wheel x={52} />
          <Wheel x={168} />
        </svg>
      </div>

      {/* Peredup agar teks di atasnya tetap terbaca. */}
      <div className="absolute inset-x-0 top-0 h-[80%] bg-background/35" />
    </div>
  );
}
