import {
  Compass,
  Layers,
  BarChart3,
  ShieldCheck,
  Code2,
  Smartphone,
  Database,
  Globe,
  Target,
  Megaphone,
  TrendingUp,
  PenTool,
  Cpu,
  Workflow,
  PlugZap,
  LineChart,
} from "lucide-react";
import type { SolutionService } from "@/content/solutions";

const iconMap = {
  compass: Compass,
  layers: Layers,
  barChart3: BarChart3,
  shieldCheck: ShieldCheck,
  code2: Code2,
  smartphone: Smartphone,
  database: Database,
  globe: Globe,
  target: Target,
  megaphone: Megaphone,
  trendingUp: TrendingUp,
  penTool: PenTool,
  cpu: Cpu,
  workflow: Workflow,
  plugZap: PlugZap,
  lineChart: LineChart,
} as const;

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: SolutionService["icon"];
  className?: string;
}) {
  const IconComponent = iconMap[name] ?? Compass;
  return <IconComponent aria-hidden="true" className={className} />;
}
