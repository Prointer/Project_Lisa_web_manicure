// components/Avatar.tsx

type AvatarProps = {
  name: string;          // используется для alt и выбора градиента
  size?: number;         // px
  corner?: number;       // радиус скругления
  className?: string;    // доп. классы при желании
};

const PALE_GRADIENTS: [string, string][]= [
  ["#FDE2E4", "#FAD2E1"], // blush → rose
  ["#FFF1E6", "#FDEAC4"], // cream → light apricot
  ["#E9F5F5", "#F0F9FF"], // mint → ice
  ["#F7E8FF", "#FFE8F5"], // lilac → pink haze
  ["#FFE7E3", "#FFF5E6"], // coral mist → vanilla
  ["#EAF2FF", "#F2F0FF"], // baby blue → lavender
];

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export default function Avatar({
  name,
  size = 44,
  corner = 12,
  className,
}: AvatarProps) {
  const idx = hash(name || "user") % PALE_GRADIENTS.length;
  const [from, to] = PALE_GRADIENTS[idx];
  const gradId = `grad_${idx}_${hash(name)}_${size}`;

  // иконка-силуэт (минималистичная)
  const iconSize = Math.round(size * 0.46);
  const stroke = "#1f2937"; // нейтральный тёмно-серый
  const strokeOpacity = 0.35;

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* фон-карточка */}
      <rect
        x="0"
        y="0"
        width={size}
        height={size}
        rx={corner}
        fill={`url(#${gradId})`}
        filter="url(#softShadow)"
      />

      {/* силуэт головы */}
      <circle
        cx={size / 2}
        cy={size / 2 - iconSize * 0.25}
        r={iconSize * 0.38}
        fill="none"
        stroke={stroke}
        strokeOpacity={strokeOpacity}
        strokeWidth="2"
      />
      {/* плечи/торс */}
      <path
        d={`
          M ${size / 2 - iconSize * 0.45} ${size / 2 + iconSize * 0.25}
          C ${size / 2 - iconSize * 0.25} ${size / 2}
            ${size / 2 + iconSize * 0.25} ${size / 2}
            ${size / 2 + iconSize * 0.45} ${size / 2 + iconSize * 0.25}
        `}
        fill="none"
        stroke={stroke}
        strokeOpacity={strokeOpacity}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
