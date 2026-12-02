import {
  AppWindow,
  Brush,
  Building2,
  CloudRain,
  Droplets,
  Home,
  Leaf,
  Sparkles,
  SprayCan,
  Sun,
  Trees,
  Waves,
  type LucideIcon,
} from "lucide-react";

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  Sparkles,
  Trees,
  Home,
  Droplets,
  AppWindow,
  CloudRain,
  Building2,
  Brush,
  SprayCan,
  Sun,
  Leaf,
  Waves,
};

export const SERVICE_ICON_OPTIONS = Object.keys(SERVICE_ICONS);

export function getServiceIcon(name?: string | null): LucideIcon {
  return (name && SERVICE_ICONS[name]) || Sparkles;
}
