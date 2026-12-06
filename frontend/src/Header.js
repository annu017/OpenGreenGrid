import { Icon } from "./ui";

const WEATHER = [
  {
    name: "Sunny",
    icon: "sun",
    on: "bg-sun-soft text-sun-deep",
    note: "Solar output is 25% higher than normal.",
  },
  {
    name: "Cloudy",
    icon: "cloud",
    on: "bg-white text-ink",
    note: "Solar output is 20% lower than normal.",
  },
  {
    name: "Rainy",
    icon: "rain",
    on: "bg-azure-soft text-azure-deep",
    note: "Solar output is 45% lower than normal.",
  },
];

export default function Header({ weather, setWeather }) {
  const current = WEATHER.find((item) => item.name === weather) || WEATHER[0];

  return (
    <header className="flex flex-col gap-8 pb-8 pt-10 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex items-start gap-4">
        <span className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-leaf text-white shadow-panel">
          <Icon name="bolt" className="h-6 w-6" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            OpenGreenGrid
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-soft">
            An AI that trades surplus solar power between homes, a solar farm
            and the largest power users in the city.
          </p>
        </div>
      </div>

      <div className="w-full lg:max-w-sm">
        <h2 id="weather-label" className="text-sm font-semibold text-ink-soft">
          Weather over Delhi NCR
        </h2>
        <div
          role="radiogroup"
          aria-labelledby="weather-label"
          className="mt-3 grid grid-cols-3 gap-1 rounded-2xl bg-ink/5 p-1"
        >
          {WEATHER.map((item) => {
            const active = weather === item.name;
            return (
              <button
                key={item.name}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setWeather(item.name)}
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                  active
                    ? `${item.on} shadow-sm`
                    : "text-ink-soft hover:bg-white/60"
                }`}
              >
                <Icon name={item.icon} className="h-5 w-5" />
                {item.name}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-ink-soft">{current.note}</p>
      </div>
    </header>
  );
}
