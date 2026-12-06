interface PortraitSubject {
  name: string;
  portraitSeed: number;
  portraitVariant: 'arch' | 'bauhaus' | 'grid' | 'prism';
  accentColor: '#634AE2' | '#EB5E9B' | '#F4C095';
}

interface MemberPortraitProps {
  member: PortraitSubject;
}

export function MemberPortrait({ member }: MemberPortraitProps) {
  const { portraitSeed, portraitVariant, accentColor, name } = member;

  const headOffset = ((portraitSeed % 3) - 1) * 3;
  const hasGlasses = portraitSeed % 3 === 0 || portraitSeed === 5 || portraitSeed === 25;
  const shortHair = portraitSeed % 2 === 1 && portraitSeed !== 25;
  const shoulderTilt = portraitSeed % 2 === 0 ? 4 : -4;

  const skinTones = ['#E8D6C6', '#D5B297', '#9F7458', '#F0DFD0', '#B68A6E', '#C99C7C'];
  const skin = skinTones[portraitSeed % skinTones.length];
  const hairTones = ['#141318', '#25222C', '#3B2C28', '#1A1822'];
  const hair = hairTones[portraitSeed % hairTones.length];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#EBE7E0] transition-all duration-500 ease-out grayscale group-hover:grayscale-0">
      <svg
        viewBox="0 0 300 400"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        role="img"
        aria-label={`Editorial studio portrait of ${name}`}
      >
        <rect width="300" height="400" fill="#ECE8E1" />

        <g stroke="#141318" strokeOpacity="0.05" strokeWidth="1">
          <line x1="75" y1="0" x2="75" y2="400" />
          <line x1="150" y1="0" x2="150" y2="400" />
          <line x1="225" y1="0" x2="225" y2="400" />
          <line x1="0" y1="100" x2="300" y2="100" />
          <line x1="0" y1="200" x2="300" y2="200" />
          <line x1="0" y1="300" x2="300" y2="300" />
        </g>

        {portraitVariant === 'arch' && (
          <g>
            <path
              d="M45 400 V155 C45 90 255 90 255 155 V400 Z"
              fill={accentColor}
              fillOpacity="0.22"
            />
            <circle cx="232" cy="84" r="24" fill="#F4C095" fillOpacity="0.85" />
          </g>
        )}

        {portraitVariant === 'bauhaus' && (
          <g>
            <circle cx="150" cy="170" r="102" fill={accentColor} fillOpacity="0.24" />
            <rect x="34" y="245" width="72" height="72" rx="14" fill="#634AE2" fillOpacity="0.16" />
            <circle cx="240" cy="90" r="12" fill="#141318" fillOpacity="0.18" />
          </g>
        )}

        {portraitVariant === 'grid' && (
          <g>
            <rect x="38" y="54" width="224" height="292" rx="22" fill="#EAE6FF" fillOpacity="0.65" />
            <circle cx="72" cy="90" r="18" fill={accentColor} />
            <line
              x1="38"
              y1="145"
              x2="262"
              y2="145"
              stroke="#141318"
              strokeOpacity="0.12"
              strokeWidth="1.5"
            />
          </g>
        )}

        {portraitVariant === 'prism' && (
          <g>
            <polygon points="150,42 268,260 32,260" fill={accentColor} fillOpacity="0.22" />
            <circle cx="220" cy="112" r="28" fill="#EAE6FF" fillOpacity="0.8" />
          </g>
        )}

        {!shortHair && (
          <path
            d={`M${98 + headOffset} 150 C${92 + headOffset} 205 ${94 + headOffset} 245 ${104 + headOffset} 265 H${196 + headOffset} C${206 + headOffset} 245 ${208 + headOffset} 205 ${202 + headOffset} 150 Z`}
            fill={hair}
          />
        )}

        <path
          d={`M48 400 C54 316 92 ${282 + shoulderTilt} 150 ${282} C208 ${282} 246 ${316 - shoulderTilt} 252 400 Z`}
          fill="#141318"
        />
        <path
          d="M122 286 L150 326 L178 286"
          fill="none"
          stroke={accentColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="192" cy="338" r="7" fill={accentColor} />
        <circle cx="192" cy="338" r="3" fill="#F7F5F2" />

        <rect x={133 + headOffset} y="238" width="34" height="52" rx="14" fill={skin} />
        <path
          d={`M${133 + headOffset} 252 Q${150 + headOffset} 266 ${167 + headOffset} 252 L${167 + headOffset} 238 H${133 + headOffset} Z`}
          fill="#141318"
          fillOpacity="0.12"
        />

        <rect x={106 + headOffset} y="124" width="88" height="120" rx="44" fill={skin} />
        <circle cx={105 + headOffset} cy="186" r="9" fill={skin} />
        <circle cx={195 + headOffset} cy="186" r="9" fill={skin} />

        {shortHair ? (
          <path
            d={`M${104 + headOffset} 168 C${102 + headOffset} 118 ${132 + headOffset} 102 ${154 + headOffset} 104 C${184 + headOffset} 106 ${198 + headOffset} 126 ${196 + headOffset} 168 C${186 + headOffset} 144 ${168 + headOffset} 138 ${146 + headOffset} 140 C${124 + headOffset} 142 ${114 + headOffset} 152 ${104 + headOffset} 168 Z`}
            fill={hair}
          />
        ) : (
          <path
            d={`M${104 + headOffset} 174 C${104 + headOffset} 116 ${132 + headOffset} 104 ${150 + headOffset} 104 C${172 + headOffset} 104 ${196 + headOffset} 120 ${196 + headOffset} 174 C${186 + headOffset} 146 ${168 + headOffset} 134 ${150 + headOffset} 142 C${132 + headOffset} 134 ${114 + headOffset} 146 ${104 + headOffset} 174 Z`}
            fill={hair}
          />
        )}

        <g stroke="#141318" strokeLinecap="round" strokeLinejoin="round">
          <path
            d={`M${124 + headOffset} 170 Q${133 + headOffset} 166 ${141 + headOffset} 169`}
            strokeWidth="2.6"
            fill="none"
          />
          <path
            d={`M${159 + headOffset} 169 Q${167 + headOffset} 166 ${176 + headOffset} 170`}
            strokeWidth="2.6"
            fill="none"
          />
          <circle cx={133 + headOffset} cy="182" r="3" fill="#141318" stroke="none" />
          <circle cx={167 + headOffset} cy="182" r="3" fill="#141318" stroke="none" />

          {hasGlasses && (
            <g fill="none" stroke="#141318" strokeWidth="2.1">
              <rect x={119 + headOffset} y="173" width="27" height="19" rx="6" />
              <rect x={154 + headOffset} y="173" width="27" height="19" rx="6" />
              <line x1={146 + headOffset} y1="181" x2={154 + headOffset} y2="181" />
            </g>
          )}

          <path
            d={`M${150 + headOffset} 182 L${147 + headOffset} 199 L${154 + headOffset} 200`}
            strokeWidth="2"
            fill="none"
            strokeOpacity="0.6"
          />
          <path
            d={`M${138 + headOffset} 215 Q${150 + headOffset} 223 ${163 + headOffset} 214`}
            strokeWidth="2.4"
            fill="none"
          />
        </g>

        <g stroke="#141318" strokeOpacity="0.28" strokeWidth="1.2">
          <line x1="18" y1="26" x2="32" y2="26" />
          <line x1="25" y1="19" x2="25" y2="33" />
        </g>
      </svg>
    </div>
  );
}
