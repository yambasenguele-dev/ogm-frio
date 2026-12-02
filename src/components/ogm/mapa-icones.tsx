// ============================================================
// MAPA DE ÍCONES: centraliza os ícones Lucide utilizados no
// site, para que os dados fiquem referenciados por nome
// ============================================================

import {
  AirVent,
  BadgeCheck,
  Bug,
  Clock,
  Coins,
  Droplets,
  FileText,
  Grid3x3,
  Hammer,
  Refrigerator,
  Rocket,
  Snowflake,
  Users,
  Waves,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const mapaIcones: Record<string, LucideIcon> = {
  ventilador: AirVent,
  chave: Wrench,
  ferramentas: Wrench,
  espiral: Waves,
  frigorifico: Refrigerator,
  pingo: Droplets,
  mosaico: Grid3x3,
  martelo: Hammer,
  inseto: Bug,
  selo: BadgeCheck,
  relogio: Clock,
  documento: FileText,
  equipa: Users,
  foguete: Rocket,
  moeda: Coins,
  neve: Snowflake,
  grelha: Grid3x3,
};

export { Snowflake };
