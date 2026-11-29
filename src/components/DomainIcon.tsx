import {
  Boxes,
  Cpu,
  Headset,
  Megaphone,
  ServerCrash,
  ShieldAlert,
  Tags,
  TrendingUp,
  Truck,
  Users,
} from 'lucide-react';
import type { DomainIconKey } from '@/data/siteData';

const DOMAIN_ICON_MAP: Record<DomainIconKey, typeof Boxes> = {
  boxes: Boxes,
  truck: Truck,
  trending: TrendingUp,
  tags: Tags,
  cpu: Cpu,
  shieldAlert: ShieldAlert,
  headset: Headset,
  megaphone: Megaphone,
  users: Users,
  serverCrash: ServerCrash,
};

export default function DomainIcon({
  icon,
  className = 'w-6 h-6 text-white',
}: {
  icon: DomainIconKey;
  className?: string;
}) {
  const Icon = DOMAIN_ICON_MAP[icon];
  return <Icon className={className} />;
}

