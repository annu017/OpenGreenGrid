import { sentence } from "./ui";

const ORDER = [
  "HIGH ENERGY DEMAND EXPECTED",
  "BATTERY MAY DRAIN SOON",
  "EXCESS SOLAR ENERGY AVAILABLE",
  "GRID STABLE",
];

const DOT = {
  "HIGH ENERGY DEMAND EXPECTED": "bg-coral",
  "BATTERY MAY DRAIN SOON": "bg-sun",
  "EXCESS SOLAR ENERGY AVAILABLE": "bg-leaf",
  "GRID STABLE": "bg-ink-faint",
};

export default function PredictionList({ predictions }) {
  const groups = {};
  predictions.forEach((item) => {
    if (!groups[item.prediction]) groups[item.prediction] = [];
    groups[item.prediction].push(item);
  });

  const keys = [
    ...ORDER.filter((key) => groups[key]),
    ...Object.keys(groups).filter((key) => !ORDER.includes(key)),
  ];

  if (keys.length === 0) {
    return (
      <div className="rounded-3xl bg-white/90 p-6 text-sm text-ink-soft shadow-panel ring-1 ring-ink/10">
        Predictions appear after the first readings arrive.
      </div>
    );
  }

  return (
    <div className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 shadow-panel md:grid-cols-2">
      {keys.map((key, index) => (
        <div
          key={key}
          className={`bg-white/90 p-5 sm:p-6 ${index === keys.length - 1 && keys.length % 2 === 1 ? "md:col-span-2" : ""}`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${DOT[key] || "bg-ink-faint"}`}
            />
            <h3 className="font-semibold">{sentence(key)}</h3>
            <span className="ml-auto rounded-full bg-ink/5 px-2 py-0.5 text-xs font-semibold tabular-nums text-ink-soft">
              {groups[key].length}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {groups[key]
              .map((item) => `${item.house} (${item.area})`)
              .join(", ")}
          </p>
        </div>
      ))}
    </div>
  );
}
