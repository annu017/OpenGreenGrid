import useEnergy, { API_URL } from "./hooks/useEnergy";
import Header from "./components/Header";
import KpiRow from "./components/KpiRow";
import ControlPanel from "./components/ControlPanel";
import EnergyMap from "./components/EnergyMap";
import TradeList from "./components/TradeList";
import AlertList from "./components/AlertList";
import AnalyticsChart from "./components/AnalyticsChart";
import GridHealth from "./components/GridHealth";
import AssetTable from "./components/AssetTable";
import PredictionList from "./components/PredictionList";
import { Section } from "./components/ui";

export default function App() {
  const energy = useEnergy();

  return (
    <div className="og" data-weather={energy.weather.toLowerCase()}>
      <div className="og-sky" aria-hidden="true">
        <span className="og-sky-layer og-sky-sunny" />
        <span className="og-sky-layer og-sky-cloudy" />
        <span className="og-sky-layer og-sky-rainy" />
      </div>

      <main className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        <Header weather={energy.weather} setWeather={energy.setWeather} />

        {energy.status === "error" && (
          <p
            role="alert"
            className="mb-6 rounded-2xl bg-coral-soft p-4 text-sm text-coral-deep"
          >
            Cannot reach the backend at {API_URL}. Start it with npm start in
            the backend folder. This page reconnects by itself.
          </p>
        )}

        <KpiRow engine={energy.engine} />
        <ControlPanel
          gridLoad={energy.gridLoad}
          setGridLoad={energy.setGridLoad}
          liveSimulation={energy.liveSimulation}
          setLiveSimulation={energy.setLiveSimulation}
          status={energy.status}
        />

        <Section
          title="City energy map"
          hint="Click a dot to see what a site makes and uses, and what the AI decided. Dashed lines show power moving from sellers to buyers."
        >
          <EnergyMap homes={energy.engine.homes} trades={energy.trades} />
        </Section>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
          <Section
            className=""
            title="Energy trades"
            hint="Sites with spare solar power sell it to the sites that need it, at the current price."
          >
            <TradeList trades={energy.trades} />
          </Section>
          <Section
            className=""
            title="Grid alerts"
            hint="Problems the AI spotted: low batteries, heavy use and load balancing."
          >
            <AlertList alerts={energy.alerts} />
          </Section>
        </div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
          <Section
            className=""
            title="Power made and used"
            hint="The last 10 readings for the whole city."
          >
            <AnalyticsChart data={energy.chartData} />
          </Section>
          <Section
            className=""
            title="Grid health"
            hint="How well local solar covers the city's demand right now."
          >
            <GridHealth engine={energy.engine} />
          </Section>
        </div>

        <Section
          title="City assets"
          hint="Every site in the grid, what it makes and uses, and the decision the AI took for it."
        >
          <AssetTable homes={energy.engine.homes} />
        </Section>

        <Section
          title="AI predictions"
          hint="What the AI expects next for each site, grouped by outcome."
        >
          <PredictionList predictions={energy.predictions} />
        </Section>
      </main>
    </div>
  );
}
