import { ROLE_STYLE } from "./ui";

const COLUMNS =
  "md:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,0.9fr)]";

function batteryColor(level) {
  if (level < 25) return "bg-coral";
  if (level < 50) return "bg-sun";
  return "bg-leaf";
}

function Cell({ label, children }) {
  return (
    <div>
      <div className="text-xs text-ink-faint md:hidden">{label}</div>
      <div className="tabular-nums">{children}</div>
    </div>
  );
}

export default function AssetTable({ homes }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white/90 shadow-panel ring-1 ring-ink/10">
      <div
        className={`hidden gap-4 border-b border-ink/10 px-6 py-3 text-xs font-medium text-ink-faint md:grid ${COLUMNS}`}
      >
        <span>Site</span>
        <span>Makes</span>
        <span>Uses</span>
        <span>Net</span>
        <span>Battery</span>
        <span>Efficiency</span>
      </div>

      <ul className="divide-y divide-ink/10">
        {homes.map((home) => {
          const role = ROLE_STYLE[home.aiRole] || ROLE_STYLE.BALANCED;
          return (
            <li
              key={home.id}
              className={`grid grid-cols-2 gap-x-4 gap-y-3 px-5 py-4 text-sm sm:px-6 md:items-center ${COLUMNS}`}
            >
              <div className="col-span-2 min-w-0 md:col-span-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{home.house}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${role.chip}`}
                  >
                    {role.label}
                  </span>
                </div>
                <div className="mt-1 text-ink-soft">
                  {home.type}, {home.area}
                </div>
                <div className="mt-1 text-xs text-ink-faint">
                  {home.aiDecision}
                </div>
              </div>

              <Cell label="Makes">{home.adjustedGeneratedPower} kWh</Cell>
              <Cell label="Uses">{home.consumedPower} kWh</Cell>
              <Cell label="Net">
                <span
                  className={
                    home.netEnergy >= 0 ? "text-leaf-deep" : "text-coral-deep"
                  }
                >
                  {home.netEnergy > 0 ? "+" : ""}
                  {home.netEnergy} kWh
                </span>
              </Cell>
              <Cell label="Battery">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-16 overflow-hidden rounded-full bg-ink/10">
                    <span
                      className={`block h-full rounded-full ${batteryColor(home.batteryLevel)}`}
                      style={{ width: `${home.batteryLevel}%` }}
                    />
                  </span>
                  {home.batteryLevel}%
                </div>
              </Cell>
              <Cell label="Efficiency">{home.efficiencyScore}%</Cell>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
