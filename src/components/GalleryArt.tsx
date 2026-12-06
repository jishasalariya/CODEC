import type { GalleryMoment } from '../data/clubData';

interface GalleryArtProps {
  theme: GalleryMoment['theme'];
}

export function GalleryArt({ theme }: GalleryArtProps) {
  return (
    <svg
      viewBox="0 0 480 320"
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      aria-hidden="true"
    >
      {theme === 'hackathon' && (
        <g>
          <rect width="480" height="320" fill="#141318" />
          <g stroke="#F7F5F2" strokeOpacity="0.06" strokeWidth="1">
            <line x1="0" y1="80" x2="480" y2="80" />
            <line x1="0" y1="160" x2="480" y2="160" />
            <line x1="0" y1="240" x2="480" y2="240" />
            <line x1="120" y1="0" x2="120" y2="320" />
            <line x1="240" y1="0" x2="240" y2="320" />
            <line x1="360" y1="0" x2="360" y2="320" />
          </g>
          <rect x="52" y="46" width="230" height="148" rx="14" fill="#F7F5F2" fillOpacity="0.95" />
          <circle cx="110" cy="116" r="28" fill="#634AE2" />
          <rect x="158" y="88" width="94" height="18" rx="9" fill="#EAE6FF" />
          <rect x="158" y="118" width="68" height="14" rx="7" fill="#141318" fillOpacity="0.2" />
          <rect x="158" y="142" width="84" height="14" rx="7" fill="#EB5E9B" />
          <circle cx="364" cy="112" r="46" fill="#634AE2" />
          <circle cx="364" cy="112" r="20" fill="#F4C095" />
          <path
            d="M282 120 C306 120 318 112 318 112"
            stroke="#EAE6FF"
            strokeWidth="3"
            strokeDasharray="5 5"
          />
          <rect x="52" y="220" width="376" height="54" rx="27" fill="#F7F5F2" fillOpacity="0.08" />
          <circle cx="88" cy="247" r="12" fill="#EB5E9B" />
          <circle cx="122" cy="247" r="12" fill="#EAE6FF" />
          <circle cx="156" cy="247" r="12" fill="#634AE2" />
          <rect x="190" y="241" width="160" height="12" rx="6" fill="#F7F5F2" fillOpacity="0.32" />
        </g>
      )}

      {theme === 'plotter' && (
        <g>
          <rect width="480" height="320" fill="#EFECE6" />
          <rect x="44" y="34" width="392" height="252" rx="12" fill="#F7F5F2" stroke="#141318" strokeOpacity="0.14" />
          {[28, 48, 68, 88, 108, 128].map((r, i) => (
            <circle
              key={r}
              cx="240"
              cy="160"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? '#634AE2' : '#141318'}
              strokeOpacity={i % 2 === 0 ? 0.72 : 0.3}
              strokeWidth="1.6"
              strokeDasharray={i === 3 ? '8 6' : undefined}
            />
          ))}
          <line x1="76" y1="64" x2="310" y2="188" stroke="#141318" strokeWidth="4" strokeLinecap="round" />
          <circle cx="310" cy="188" r="11" fill="#EB5E9B" stroke="#141318" strokeWidth="2" />
        </g>
      )}

      {theme === 'studio' && (
        <g>
          <rect width="480" height="320" fill="#EAE6FF" />
          <rect x="0" y="210" width="480" height="110" fill="#141318" />
          <rect x="64" y="84" width="144" height="126" rx="18" fill="#F7F5F2" />
          <circle cx="136" cy="147" r="36" fill="#634AE2" />
          <rect x="232" y="108" width="184" height="102" rx="18" fill="#F4C095" />
          <circle cx="324" cy="159" r="24" fill="#141318" />
          <circle cx="324" cy="159" r="9" fill="#F7F5F2" />
          <rect x="64" y="246" width="120" height="14" rx="7" fill="#EAE6FF" fillOpacity="0.6" />
          <rect x="200" y="246" width="84" height="14" rx="7" fill="#F7F5F2" fillOpacity="0.3" />
        </g>
      )}

      {theme === 'workshop' && (
        <g>
          <rect width="480" height="320" fill="#634AE2" />
          <g stroke="#F7F5F2" strokeOpacity="0.14" strokeWidth="1.2">
            <circle cx="240" cy="160" r="140" fill="none" />
            <circle cx="240" cy="160" r="95" fill="none" />
            <line x1="40" y1="160" x2="440" y2="160" />
            <line x1="240" y1="20" x2="240" y2="300" />
          </g>
          <path
            d="M40 190 C120 70, 200 250, 280 130 C340 45, 400 210, 440 140"
            fill="none"
            stroke="#F4C095"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M40 210 C120 100, 200 270, 280 155 C340 75, 400 230, 440 165"
            fill="none"
            stroke="#F7F5F2"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="280" cy="130" r="10" fill="#F7F5F2" />
          <circle cx="152" cy="148" r="10" fill="#141318" />
        </g>
      )}
    </svg>
  );
}
