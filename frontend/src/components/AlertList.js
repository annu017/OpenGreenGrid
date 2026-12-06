import { sentence } from "./ui";

export default function AlertList({ alerts }) {
  if (alerts.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-3xl bg-white/90 p-6 text-sm text-ink-soft shadow-panel ring-1 ring-ink/10">
        <span className="h-2.5 w-2.5 rounded-full bg-leaf" />
        No alerts. The grid is stable.
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {alerts.map((alert, index) => (
        <li
          key={`${alert.house}-${alert.message}-${index}`}
          className="rounded-2xl border-l-4 border-coral bg-white/90 py-3 pl-4 pr-5 shadow-panel ring-1 ring-ink/10"
        >
          <p className="font-semibold">{alert.house}</p>
          <p className="text-sm text-ink-soft">{alert.area}</p>
          <p className="mt-1 text-sm font-medium text-coral-deep">
            {sentence(alert.message)}
          </p>
        </li>
      ))}
    </ul>
  );
}
