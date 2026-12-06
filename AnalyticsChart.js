import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const MADE = "#1e9e6a";
const USED = "#e4584b";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl bg-white px-3 py-2 text-xs shadow-panel ring-1 ring-ink/10">
      <div className="mb-1 text-ink-faint">{label}</div>
      {payload.map((item) => (
        <div key={item.dataKey} className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: item.dataKey === "generated" ? MADE : USED }}
          />
          {item.name}:{" "}
          <span className="font-semibold tabular-nums">{item.value} kWh</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsChart({ data }) {
  const latest = data[data.length - 1];

  return (
    <div className="rounded-3xl bg-white/90 p-5 shadow-panel ring-1 ring-ink/10 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-leaf" />
          Power made
          <span className="font-semibold tabular-nums">
            {latest ? latest.generated : 0} kWh
          </span>
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-coral" />
          Power used
          <span className="font-semibold tabular-nums">
            {latest ? latest.consumed : 0} kWh
          </span>
        </span>
      </div>

      <div className="mt-4 h-72">
        {data.length < 2 ? (
          <div className="grid h-full place-items-center text-sm text-ink-soft">
            Waiting for the first readings...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="og-made" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={MADE} stopOpacity={0.24} />
                  <stop offset="100%" stopColor={MADE} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="rgba(18, 58, 49, 0.08)" />
              <XAxis
                dataKey="time"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "#8aa09a" }}
                minTickGap={48}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={40}
                tick={{ fontSize: 12, fill: "#8aa09a" }}
              />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="generated"
                name="Made"
                stroke={MADE}
                strokeWidth={2.5}
                fill="url(#og-made)"
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="consumed"
                name="Used"
                stroke={USED}
                strokeWidth={2.5}
                fill="none"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
