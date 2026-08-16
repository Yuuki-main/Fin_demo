import {
  Sparkles,
  Percent,
  Leaf,
  User,
  Tag,
  Home,
  Users,
  Building2,
  Map,
  Zap,
  Wrench,
  UserCircle,
  Smartphone,
  HelpCircle,
  ChevronRight,
  Handshake,
  Megaphone,
  Headphones,
  Landmark,
  Briefcase,
} from "lucide-react";

const iconMap = {
  sparkles: Sparkles,
  percent: Percent,
  leaf: Leaf,
  user: User,
  tag: Tag,
  home: Home,
  users: Users,
  building: Building2,
  map: Map,
  zap: Zap,
  wrench: Wrench,
  "user-circle": UserCircle,
  smartphone: Smartphone,
  "help-circle": HelpCircle,
  handshake: Handshake,
  megaphone: Megaphone,
  headphones: Headphones,
  landmark: Landmark,
  briefcase: Briefcase,
};

export function NavIcon({ name, className = "w-4 h-4" }) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon className={className} strokeWidth={1.75} />;
}

export function IconBadge({ name, accentClass, size = "md" }) {
  const dim = size === "sm" ? "w-7 h-7" : "w-9 h-9";
  const iconDim = size === "sm" ? "w-[15px] h-[15px]" : "w-[18px] h-[18px]";

  return (
    <span
      className={`shrink-0 ${dim} rounded-full flex items-center justify-center ${accentClass}`}
    >
      <NavIcon name={name} className={iconDim} />
    </span>
  );
}

export function ChevronRightIcon({ className = "w-4 h-4" }) {
  return <ChevronRight className={className} strokeWidth={1.75} />;
}
