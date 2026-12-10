import {
  Activity,
  ArrowLeftRight,
  ChartCandlestick,
  Crosshair,
  Eye,
  FlaskConical,
  NotebookPen,
  Table,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { SimulatorFeatureId } from "@/content/simulator";

export const simulatorFeatureIcons: Record<SimulatorFeatureId, LucideIcon> = {
  capital: Wallet,
  orders: ArrowLeftRight,
  watch: Eye,
  charts: ChartCandlestick,
  chain: Table,
  exits: Crosshair,
  journal: NotebookPen,
  analytics: Activity,
  testing: FlaskConical,
};