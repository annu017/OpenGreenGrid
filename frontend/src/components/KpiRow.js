import { RUPEE } from "./ui";

export default function KpiRow({ engine }) {
  const cells = [
    {
      label: "City assets",
      value: engine.homes.length,
      unit: "",
      dot: "bg-ink-faint",
    },
    {
      label: "Selling energy",
      value: engine.sellers.length,
      unit: "",
      dot: "bg-leaf",
    },
    {
      label: "Buying energy",
      value: engine.buyers.length,
      unit: "",
      dot: "bg-coral",
    },
    {
      label: "Energy price",
      value: `${RUPEE}${engine.energyPrice}`,
      unit: "/kWh",
      dot: "bg-sun",
    },
    {
      label: "Carbon saved",
      value: engine.carbonSaved,
      unit: "kg",
      dot: "bg-azure",
    },
  ];

  return (
    <section
      aria-label="City summary"
      className="overflow-hidden rounded-[28px] bg-ink/10 shadow-panel"
    >
      <dl className="grid grid-cols-2 gap-px md:grid-cols-5">
        {cells.map((cell, index) => (
          <div
            key={cell.label}
            className={`bg-white/90 px-5 py-5 sm:px-6 ${index === cells.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
          >
            <dt className="flex items-center gap-2 text-sm text-ink-soft">
              <span className={`h-2 w-2 rounded-full ${cell.dot}`} />
              {cell.label}
            </dt>
            <dd className="mt-3 font-display text-2xl font-medium tabular-nums sm:text-3xl">
              {cell.value}
              <span className="ml-1 font-sans text-sm font-normal text-ink-soft">
                {cell.unit}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
