import { intervals } from "./data";
import type { Prescription } from "@/hooks/use-prescriptions";

export const modes = {
  normal: "Normal",
  worst: "Extremos",
  empty: "Vazia",
  one: "1",
  huge: "1.000",
} as const;
export type Mode = keyof typeof modes;

const names = [
  "Solução oftálmica lubrificante sem conservantes – embalagem individual",
  "Hidroxipropilmetilcelulose",
  "B",
  "ビタミンＣ",
  "قطرات للعين",
  "Cuidados da manhã ☀️",
  "Cuidados da manhã ☀️",
];

export function fixture(mode: Mode): Prescription[] | null {
  if (mode === "normal") return null;
  const length = { worst: names.length, empty: 0, one: 1, huge: 1000 }[mode];
  return Array.from({ length }, (_, i) => ({
    id: "preview-" + i,
    name: names[i % names.length],
    time: ["00:00", "23:59", "08:05"][i % 3],
    interval: intervals[(i + 2) % intervals.length],
  }));
}
