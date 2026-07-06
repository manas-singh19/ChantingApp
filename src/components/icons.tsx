/**
 * Icon set — 1.7–2px stroke SVGs recreated verbatim from the design handoff
 * so stroke weight and geometry match the mockups pixel-for-pixel.
 * All icons share a 24×24 viewBox. Pass `size`, `color`, and `strokeWidth`.
 */
import React from 'react';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';

export interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const Base: React.FC<
  IconProps & { children: React.ReactNode; fill?: string }
> = ({ size = 24, color = '#1A1714', strokeWidth = 1.8, fill = 'none', children }) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round">
    {children}
  </Svg>
);

export const ChevronLeft = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Path d="M15 4 7 12l8 8" />
  </Base>
);

export const ChevronRight = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Path d="m9 4 8 8-8 8" />
  </Base>
);

export const ChevronRightThin = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Path d="m9 5 7 7-7 7" />
  </Base>
);

export const ChevronLeftThin = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Path d="m15 5-7 7 7 7" />
  </Base>
);

export const ChevronDown = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Path d="m5 9 7 7 7-7" />
  </Base>
);

export const Eye = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.6}>
    <Path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
    <Circle cx={12} cy={12} r={2.7} />
  </Base>
);

export const Mail = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Rect x={3} y={5} width={18} height={14} rx={3} />
    <Path d="m3.5 7 8.5 6 8.5-6" />
  </Base>
);

export const Bell = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.7}>
    <Path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" />
    <Path d="M10 19a2 2 0 0 0 4 0" />
  </Base>
);

export const Check = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2.4}>
    <Path d="m4 12.5 5.5 5.5L20 6.5" />
  </Base>
);

export const CheckSmall = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 3}>
    <Path d="m4 12.5 5.5 5.5L20 6.5" />
  </Base>
);

export const Mic = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Rect x={9} y={3} width={6} height={11} rx={3} />
    <Path d="M5 11a7 7 0 0 0 14 0" />
    <Path d="M12 18v3" />
  </Base>
);

export const Plus = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Path d="M12 5v14M5 12h14" />
  </Base>
);

export const Info = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Circle cx={12} cy={12} r={9} />
    <Path d="M12 8v5M12 16.5v.5" />
  </Base>
);

export const Flame = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Path d="M12 3c2 3.5 6 4.5 6 9a6 6 0 0 1-12 0c0-4.5 4-5.5 6-9Z" />
  </Base>
);

export const FlameDrop = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M12 3c2 3.5 6 4.5 6 9a6 6 0 0 1-12 0c0-4.5 4-5.5 6-9Z" />
    <Path d="M12 21v-4" />
  </Base>
);

export const Search = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Circle cx={11} cy={11} r={7} />
    <Path d="m16.5 16.5 4 4" />
  </Base>
);

export const Globe = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.7}>
    <Circle cx={12} cy={12} r={9} />
    <Path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
  </Base>
);

export const Sun = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.7}>
    <Path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
    <Circle cx={12} cy={12} r={4} />
  </Base>
);

export const Logout = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.7}>
    <Path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" />
  </Base>
);

export const Camera = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M4 8h3l2-3h6l2 3h3v11H4Z" />
    <Circle cx={12} cy={13} r={3} />
  </Base>
);

export const Clock = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Circle cx={12} cy={12} r={9} />
    <Path d="M12 7v5l3.5 2" />
  </Base>
);

export const BarChart = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M4 18V8M10 18V4M16 18v-8M22 18H2" />
  </Base>
);

export const Undo = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 2}>
    <Path d="M9 14 4 9l5-5" />
    <Path d="M4 9h10a6 6 0 0 1 0 12h-3" />
  </Base>
);

export const Trash = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l1 13h9l1-13" />
  </Base>
);

export const Lock = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Rect x={5} y={10} width={14} height={10} rx={2.5} />
    <Path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </Base>
);

export const Play = (p: IconProps) => (
  <Base {...p} fill={p.color ?? '#1A1714'} strokeWidth={0}>
    <Path d="M8 5v14l11-7Z" />
  </Base>
);

export const Sync = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4" />
  </Base>
);

export const WifiOff = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M1.5 4.5 22 21M5 9.5A13 13 0 0 1 8.5 7.4M2 7a16.5 16.5 0 0 1 4-2.7M12 13.5a5.5 5.5 0 0 1 3.5 1.2M8.5 14.7a5.5 5.5 0 0 1 1.6-.9" />
    <Circle cx={12} cy={18.5} r={1.4} fill={p.color ?? '#C98E5F'} stroke="none" />
  </Base>
);

export const VolumeButtons = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Rect x={8} y={2.5} width={8} height={19} rx={4} />
    <Path d="M12 6.5v3" />
  </Base>
);

export const Moon = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
  </Base>
);

export const Headphones = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M4 15v-3a8 8 0 0 1 16 0v3" />
    <Rect x={2.5} y={14} width={4.5} height={6.5} rx={1.8} />
    <Rect x={17} y={14} width={4.5} height={6.5} rx={1.8} />
  </Base>
);

export const Share = (p: IconProps) => (
  <Base {...p} strokeWidth={p.strokeWidth ?? 1.8}>
    <Path d="M12 3v13M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
  </Base>
);

/* ── Bottom-nav icons (accept `active` to switch to a filled variant) ── */
export const NavHome = ({ active, ...p }: IconProps & { active?: boolean }) => (
  <Base {...p} strokeWidth={active ? 1.4 : 1.7} fill={active ? p.color : 'none'}>
    <Path d="M3 10.2 12 3l9 7.2V21h-6v-6h-6v6H3Z" />
  </Base>
);

export const NavCompass = ({ active, ...p }: IconProps & { active?: boolean }) => (
  <Base {...p} strokeWidth={active ? 1.6 : 1.7}>
    <Circle cx={12} cy={12} r={9} />
    <Path
      d="m15.5 8.5-2 5-5 2 2-5Z"
      fill={active ? p.color : 'none'}
    />
  </Base>
);

export const NavUser = ({ active, ...p }: IconProps & { active?: boolean }) => (
  <Base {...p} strokeWidth={1.7}>
    <G fill={active ? p.color : 'none'} stroke={active ? 'none' : p.color}>
      <Circle cx={12} cy={8.2} r={3.6} />
      <Path d="M4.5 20.4c1.3-3.6 4.2-5.4 7.5-5.4s6.2 1.8 7.5 5.4" />
    </G>
  </Base>
);
