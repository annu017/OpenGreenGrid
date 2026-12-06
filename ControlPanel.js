function loadHint(load) {
  if (load > 85)
    return "Above 85%: the AI reroutes power to prevent a blackout.";
  if (load > 80) return "Above 80%: the energy price goes up.";
  return "Normal load. Prices stay steady.";
}

function loadColor(load) {
  if (load > 85) return "text-coral-deep";
  if (load > 80) return "text-sun-deep";
  return "text-ink";
}

export default function ControlPanel({
  gridLoad,
  setGridLoad,
  liveSimulation,
  setLiveSimulation,
  status,
}) {
  const live = liveSimulation && status === "ok";
  const fill = ((gridLoad - 30) / 70) * 100;
  const liveNote =
    status === "error"
      ? "Backend offline."
      : liveSimulation
        ? "Updates every 3 seconds."
        : "Paused for presentation.";

  return (
    <section
      aria-label="Simulation controls"
      className="mt-6 grid gap-px overflow-hidden rounded-3xl bg-ink/10 shadow-panel lg:grid-cols-[1.6fr_1fr]"
    >
      <div className="bg-white/90 p-5 sm:p-6">
        <div className="flex items-baseline justify-between">
          <label
            htmlFor="grid-load"
            className="text-sm font-semibold text-ink-soft"
          >
            Grid load
          </label>
          <output
            htmlFor="grid-load"
            className={`font-display text-2xl font-medium tabular-nums ${loadColor(gridLoad)}`}
          >
            {gridLoad}%
          </output>
        </div>
        <input
          id="grid-load"
          type="range"
          min="30"
          max="100"
          value={gridLoad}
          onChange={(e) => setGridLoad(Number(e.target.value))}
          style={{ "--fill": `${fill}%` }}
          className="og-range mt-3 w-full"
        />
        <p className="mt-3 text-sm text-ink-soft">{loadHint(gridLoad)}</p>
      </div>

      <div className="bg-white/90 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="live-label"
              className="flex items-center gap-2 text-sm font-semibold text-ink-soft"
            >
              <span className="relative flex h-2.5 w-2.5">
                {live && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60 motion-reduce:animate-none" />
                )}
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                    status === "error"
                      ? "bg-coral"
                      : live
                        ? "bg-leaf"
                        : "bg-ink-faint"
                  }`}
                />
              </span>
              Live simulation
            </h2>
            <p className="mt-3 text-sm text-ink-soft">{liveNote}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={liveSimulation}
            aria-labelledby="live-label"
            onClick={() => setLiveSimulation((value) => !value)}
            className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${
              liveSimulation ? "bg-leaf" : "bg-ink/25"
            }`}
          >
            <span
              className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                liveSimulation ? "translate-x-6" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
