import type { IconType } from "react-icons";
import {
  LuArrowLeft,
  LuArrowRight,
  LuBell,
  LuBookOpen,
  LuCheck,
  LuChevronDown,
  LuChevronRight,
  LuCircleHelp,
  LuCirclePlay,
  LuClapperboard,
  LuCreditCard,
  LuCrosshair,
  LuDownload,
  LuEllipsis,
  LuFlag,
  LuLock,
  LuMapPin,
  LuMenu,
  LuMinus,
  LuMoon,
  LuNavigation,
  LuPlus,
  LuSearch,
  LuShare,
  LuSparkles,
  LuSun,
  LuTrophy,
  LuUser,
  LuVideo,
  LuX,
} from "react-icons/lu";

type IconProps = {
  size?: number;
  className?: string;
};

function I({ icon: Icon, size = 20, className }: IconProps & { icon: IconType }) {
  return <Icon size={size} className={className} aria-hidden />;
}

export const Icons = {
  arrow: (p?: IconProps) => <I icon={LuArrowRight} size={p?.size ?? 16} className={p?.className} />,
  arrowLg: (p?: IconProps) => <I icon={LuArrowRight} size={p?.size ?? 20} className={p?.className} />,
  back: (p?: IconProps) => <I icon={LuArrowLeft} size={p?.size ?? 22} className={p?.className} />,
  menu: (p?: IconProps) => <I icon={LuMenu} size={p?.size ?? 22} className={p?.className} />,
  close: (p?: IconProps) => <I icon={LuX} size={p?.size ?? 22} className={p?.className} />,
  flag: (p?: IconProps) => <I icon={LuFlag} size={p?.size ?? 20} className={p?.className} />,
  trophy: (p?: IconProps) => <I icon={LuTrophy} size={p?.size ?? 20} className={p?.className} />,
  video: (p?: IconProps) => <I icon={LuVideo} size={p?.size ?? 20} className={p?.className} />,
  play: (p?: IconProps) => <I icon={LuCirclePlay} size={p?.size ?? 22} className={p?.className} />,
  swings: (p?: IconProps) => <I icon={LuClapperboard} size={p?.size ?? 22} className={p?.className} />,
  bars: (p?: IconProps) => (
    <svg
      width={p?.size ?? 22}
      height={p?.size ?? 22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={p?.className}
    >
      <path d="M7 21V11M12 21V5M17 21v-7" />
    </svg>
  ),
  download: (p?: IconProps) => <I icon={LuDownload} size={p?.size ?? 20} className={p?.className} />,
  chevron: (p?: IconProps) => <I icon={LuChevronRight} size={p?.size ?? 20} className={`${p?.className ?? ""} chev`.trim()} />,
  chevronDown: (p?: IconProps) => <I icon={LuChevronDown} size={p?.size ?? 14} className={p?.className} />,
  book: (p?: IconProps) => <I icon={LuBookOpen} size={p?.size ?? 20} className={p?.className} />,
  pin: (p?: IconProps) => <I icon={LuMapPin} size={p?.size ?? 20} className={p?.className} />,
  user: (p?: IconProps) => <I icon={LuUser} size={p?.size ?? 18} className={p?.className} />,
  help: (p?: IconProps) => <I icon={LuCircleHelp} size={p?.size ?? 20} className={p?.className} />,
  share: (p?: IconProps) => <I icon={LuShare} size={p?.size ?? 20} className={p?.className} />,
  minus: (p?: IconProps) => <I icon={LuMinus} size={p?.size ?? 20} className={p?.className} />,
  plus: (p?: IconProps) => <I icon={LuPlus} size={p?.size ?? 20} className={p?.className} />,
  check: (p?: IconProps) => <I icon={LuCheck} size={p?.size ?? 20} className={p?.className} />,
  card: (p?: IconProps) => <I icon={LuCreditCard} size={p?.size ?? 20} className={p?.className} />,
  lock: (p?: IconProps) => <I icon={LuLock} size={p?.size ?? 14} className={p?.className} />,
  search: (p?: IconProps) => <I icon={LuSearch} size={p?.size ?? 20} className={p?.className} />,
  locate: (p?: IconProps) => <I icon={LuCrosshair} size={p?.size ?? 22} className={p?.className} />,
  nav: (p?: IconProps) => <I icon={LuNavigation} size={p?.size ?? 18} className={p?.className} />,
  bell: (p?: IconProps) => <I icon={LuBell} size={p?.size ?? 20} className={p?.className} />,
  more: (p?: IconProps) => <I icon={LuEllipsis} size={p?.size ?? 18} className={p?.className} />,
  sun: (p?: IconProps) => <I icon={LuSun} size={p?.size ?? 16} className={p?.className} />,
  moon: (p?: IconProps) => <I icon={LuMoon} size={p?.size ?? 16} className={p?.className} />,
  sparkles: (p?: IconProps) => <I icon={LuSparkles} size={p?.size ?? 20} className={p?.className} />,
};
