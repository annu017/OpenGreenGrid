import { sentence } from "./ui";

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const STATUS_DOT = {
  "GRID OPERATING EFFICIENTLY": "bg-leaf",
  "AI PREVENTED OVERLOAD": "bg-azure",
  "HIGH GRID LOAD DETECTED": "bg-coral",
};

export default function GridHealth({ engine }) {
  const share = Math.max(0, Math.min(100, engine.renewablePercentage));
  const filled = (share / 100) * CIRCUMFERENCE;

  return (
    <div className="rounded-3xl bg-white/90 p-6 shadow-panel ring-1 ring-ink/10">
      <div className="flex items-center gap-6">
        <div className="relative h-36 w-36 shrink-0">
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="rgba(18, 58, 49, 0.1)"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="#1e9e6a"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${filled} ${CIRCUMFERENCE}`}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="font-display text-xl font-medium tabular-nums">
                {engine.renewablePercentage}%
              </div>
              <div className="text-xs text-ink-soft">renewable</div>
            </div>
          </div>
        </div>

        <dl className="min-w-0 flex-1 space-y-4 text-sm">
          <div>
            <dt className="flex items-center gap-2 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-leaf" />
              Total made
            </dt>
            <dd className="mt-1 font-display text-lg font-medium tabular-nums">
              {engine.totalGenerated} kWh
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-coral" />
              Total used
            </dt>
            <dd className="mt-1 font-display text-lg font-medium tabular-nums">
              {engine.totalConsumed} kWh
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-ink/5 px-4 py-3 text-sm">
        <span
          className={`h-2.5 w-2.5 shrink-0 rounded-full ${STATUS_DOT[engine.gridStatus] || "bg-ink-faint"}`}
        />
        <span className="font-semibold">{sentence(engine.gridStatus)}</span>
      </div>

      {engine.blackoutPrevented && (
        <p className="mt-3 text-sm text-ink-soft">
          The AI rerouted surplus solar power and prevented an overload.
        </p>
      )}
      <p className="mt-3 text-xs text-ink-faint">
        Renewable share is the power made divided by the power used.
      </p>
    </div>
  );
}
