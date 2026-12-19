export interface Month {
  name: string;
  warm: number;
  hot: number;
}
export const months: Month[] = [
  { name: "Июнь", warm: 92, hot: 9 },
  { name: "Июль", warm: 127, hot: 14 },
  { name: "Август", warm: 176, hot: 18 },
];
export const source = {
  demandHours: 48,
  usefulHours: 7,
  days: 7,
  eveningShare: 64,
  eveningStart: "18:30",
  eveningEnd: "22:30",
  peakDays: 2,
  launchContacts: 420,
  peakContacts: 690,
  peakHot: 86,
  team: {
    staff: 12,
    shift: 9.2,
    calls: 96,
    messages: 118,
    phoneMinutes: 128,
    activityHours: 6.2,
  },
  response: { median: "8 ч 40 мин", within15: 6, within3h: 34, automation: 65 },
  funnel: { warm: [100, 64, 18, 7], hot: [100, 82, 61, 43] },
  reserve: [0.2, 0.3],
} as const;
export const format = (n: number, digits = 1) =>
  new Intl.NumberFormat("ru-RU", { maximumFractionDigits: digits }).format(n);
export const growth = (current: number, previous: number) =>
  (current / previous - 1) * 100;
export function monthStats(index: number) {
  const current = months[index];
  const previous = months[index - 1];
  return {
    ...current,
    warmGrowth: previous ? growth(current.warm, previous.warm) : null,
    hotGrowth: previous ? growth(current.hot, previous.hot) : null,
    ratio: current.warm / current.hot,
  };
}
export const staffing = (() => {
  const shift = Math.ceil(source.demandHours / source.usefulHours);
  const weekly = shift * source.days;
  const base = Math.ceil(weekly / 5);
  return {
    shift,
    weekly,
    sixDays: Math.ceil(weekly / 6),
    base,
    recommended: source.reserve.map((r) => Math.ceil(base * (1 + r))),
  };
})();
type CapacityResult = {
  hours: number;
  perPerson: number;
  balance: number;
  utilization: number;
  status: "Дефицит" | "Баланс" | "Резерв";
};

export function capacity(managers: number): CapacityResult {
  if (!Number.isInteger(managers) || managers < 1)
    throw new RangeError(
      "Количество менеджеров должно быть положительным целым числом",
    );
  const hours = managers * source.usefulHours;
  return {
    hours,
    perPerson: source.demandHours / managers,
    balance: hours - source.demandHours,
    utilization: (source.demandHours / hours) * 100,
    status:
      managers < staffing.shift
        ? "Дефицит"
        : managers === staffing.shift
          ? "Баланс"
          : "Резерв",
  };
}
export const comparison = {
  ratio: source.funnel.hot[3] / source.funnel.warm[3],
  difference: source.funnel.hot[3] - source.funnel.warm[3],
};
