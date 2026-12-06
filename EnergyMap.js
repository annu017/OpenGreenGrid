import { Fragment } from "react";
import {
  CircleMarker,
  MapContainer,
  Pane,
  Polyline,
  Popup,
  TileLayer,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { RUPEE, ROLE_STYLE } from "./ui";

const CENTER = [28.6139, 77.209];
const TILES = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const CREDIT =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function radiusFor(role) {
  if (role === "SELLER") return 13;
  if (role === "BUYER") return 11;
  return 9;
}

function Stat({ label, value }) {
  return (
    <div>
      <dt className="text-ink-faint">{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

function Legend() {
  return (
    <ul className="pointer-events-none absolute bottom-6 left-4 z-[1000] space-y-1.5 rounded-2xl bg-white/90 px-4 py-3 text-xs shadow-panel ring-1 ring-ink/10">
      {Object.values(ROLE_STYLE).map((role) => (
        <li key={role.label} className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${role.dot}`} />
          {role.label}
        </li>
      ))}
      <li className="flex items-center gap-2">
        <svg width="20" height="6" viewBox="0 0 20 6" aria-hidden="true">
          <line
            x1="1.5"
            y1="3"
            x2="18.5"
            y2="3"
            stroke="#e8930c"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="5 5"
          />
        </svg>
        Power flow
      </li>
    </ul>
  );
}

export default function EnergyMap({ homes, trades }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white shadow-panel ring-1 ring-ink/10">
      <MapContainer
        center={CENTER}
        zoom={11}
        scrollWheelZoom={false}
        className="h-[420px] w-full sm:h-[560px]"
      >
        <TileLayer url={TILES} attribution={CREDIT} />

        <Pane name="flows" style={{ zIndex: 410 }}>
          {trades.map((trade) => {
            const line = [
              [trade.fromLatitude, trade.fromLongitude],
              [trade.toLatitude, trade.toLongitude],
            ];
            return (
              <Fragment key={trade.id}>
                <Polyline
                  positions={line}
                  pathOptions={{
                    color: "#ffffff",
                    weight: 8,
                    opacity: 0.85,
                    interactive: false,
                  }}
                />
                <Polyline
                  positions={line}
                  pathOptions={{
                    color: "#e8930c",
                    weight: 4,
                    opacity: 1,
                    dashArray: "10 12",
                    lineCap: "round",
                    className: "og-flow",
                  }}
                >
                  <Popup pane="popupPane">
                    <div className="min-w-[190px] text-sm">
                      <div className="font-display text-base font-medium">
                        Power flow
                      </div>
                      <div className="mt-1 text-ink-soft">
                        {trade.from} to {trade.to}
                      </div>
                      <div className="mt-2 font-semibold tabular-nums">
                        {trade.energy} kWh for {RUPEE}
                        {trade.totalCost}
                      </div>
                    </div>
                  </Popup>
                </Polyline>
              </Fragment>
            );
          })}
        </Pane>

        <Pane name="sites" style={{ zIndex: 420 }}>
          {homes.map((home) => {
            const role = ROLE_STYLE[home.aiRole] || ROLE_STYLE.BALANCED;
            return (
              <CircleMarker
                key={home.id}
                center={[home.latitude, home.longitude]}
                radius={radiusFor(home.aiRole)}
                pathOptions={{
                  color: "#ffffff",
                  weight: 3,
                  fillColor: role.color,
                  fillOpacity: 1,
                }}
              >
                <Popup pane="popupPane">
                  <div className="min-w-[210px] text-sm">
                    <div className="font-display text-base font-medium">
                      {home.house}
                    </div>
                    <div className="mt-1 text-ink-soft">
                      {home.area}, {home.zone}
                    </div>
                    <span
                      className={`mt-3 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${role.chip}`}
                    >
                      {role.label}
                    </span>
                    <dl className="mt-3 grid grid-cols-3 gap-3 text-xs">
                      <Stat
                        label="Makes"
                        value={`${home.adjustedGeneratedPower} kWh`}
                      />
                      <Stat label="Uses" value={`${home.consumedPower} kWh`} />
                      <Stat label="Battery" value={`${home.batteryLevel}%`} />
                    </dl>
                    <div className="mt-3 text-xs leading-relaxed text-ink-soft">
                      {home.aiDecision}
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </Pane>
      </MapContainer>
      <Legend />
    </div>
  );
}
