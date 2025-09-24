export const user = "Júlio Santana";
export const intervals = [
  "A cada 6 horas",
  "A cada 8 horas",
  "A cada 12 horas",
  "A cada 1 dia",
  "A cada 7 dias",
];
export const examples = ["14:00", "08:00", "12:00"].map((time, i) => ({
  id: String(i),
  name: "Nome do remédio",
  time,
  interval: intervals[[2, 4, 3][i]],
}));
