import { RUPEE } from "./ui";

export default function TradeList({ trades }) {
  if (trades.length === 0) {
    return (
      <div className="rounded-3xl bg-white/90 p-6 text-sm text-ink-soft shadow-panel ring-1 ring-ink/10">
        No trades right now. A trade appears when one site has spare power and
        another needs it.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-ink/10 overflow-hidden rounded-3xl bg-white/90 shadow-panel ring-1 ring-ink/10">
      {trades.map((trade) => (
        <li
          key={trade.id}
          className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6"
        >
          <div className="min-w-0">
            <p className="text-base leading-snug">
              <span className="font-semibold">{trade.from}</span> sold{" "}
              <span className="font-semibold tabular-nums text-leaf-deep">
                {trade.energy} kWh
              </span>{" "}
              to <span className="font-semibold">{trade.to}</span>
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {trade.fromArea} to {trade.toArea}
            </p>
            <p className="mt-2 text-sm text-ink-soft">{trade.reason}</p>
            <p className="mt-2 break-all font-mono text-xs text-ink-faint">
              Hash {trade.transactionHash}
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="font-display text-xl font-medium tabular-nums">
              {RUPEE}
              {trade.totalCost}
            </p>
            <p className="mt-1 text-sm tabular-nums text-ink-soft">
              {RUPEE}
              {trade.price}/kWh
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
