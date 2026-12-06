import { useEffect, useMemo, useState } from "react";

export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function getWeatherMultiplier(weather) {
  if (weather === "Sunny") return 1.25;
  if (weather === "Cloudy") return 0.8;
  if (weather === "Rainy") return 0.55;
  return 1;
}

export function runEnergyDecisionEngine(
  homes,
  weather,
  gridLoad,
  backendImpact,
) {
  const weatherMultiplier = getWeatherMultiplier(weather);

  const analyzedHomes = homes.map((home) => {
    const adjustedGeneratedPower = Number(
      (Number(home.generatedPower || 0) * weatherMultiplier).toFixed(2),
    );
    const consumedPower = Number(home.consumedPower || 0);
    const batteryLevel = Number(home.batteryLevel || 0);
    const netEnergy = Number(
      (adjustedGeneratedPower - consumedPower).toFixed(2),
    );

    let aiRole = "BALANCED";
    let aiDecision = "Maintain current energy usage";

    if (netEnergy > 1.5 && batteryLevel > 50) {
      aiRole = "SELLER";
      aiDecision = "Sell surplus renewable energy to nearby buyers";
    } else if (netEnergy > 0 && batteryLevel <= 50) {
      aiRole = "STORAGE";
      aiDecision = "Store surplus energy in battery";
    } else if (netEnergy < -1) {
      aiRole = "BUYER";
      aiDecision = "Buy renewable energy from local sellers";
    }

    return {
      ...home,
      adjustedGeneratedPower,
      netEnergy,
      aiRole,
      aiDecision,
    };
  });

  const sellers = analyzedHomes.filter((home) => home.aiRole === "SELLER");
  const buyers = analyzedHomes.filter((home) => home.aiRole === "BUYER");

  const totalGenerated = Number(
    analyzedHomes
      .reduce((sum, home) => sum + home.adjustedGeneratedPower, 0)
      .toFixed(2),
  );

  const totalConsumed = Number(
    analyzedHomes
      .reduce((sum, home) => sum + Number(home.consumedPower || 0), 0)
      .toFixed(2),
  );

  let energyPrice = 6;
  if (buyers.length > sellers.length) energyPrice += 2;
  if (sellers.length > buyers.length) energyPrice -= 1;
  if (gridLoad > 80) energyPrice += 3;

  const renewablePercentage =
    totalConsumed > 0
      ? Number(((totalGenerated / totalConsumed) * 100).toFixed(1))
      : 0;

  return {
    homes: analyzedHomes,
    sellers,
    buyers,
    totalGenerated,
    totalConsumed,
    renewablePercentage,
    energyPrice: backendImpact?.energyPrice || Math.max(3, energyPrice),
    carbonSaved:
      backendImpact?.carbonSaved || Number((totalGenerated * 0.7).toFixed(2)),
    blackoutPrevented: backendImpact?.blackoutPrevented || false,
    gridStatus: backendImpact?.blackoutPrevented
      ? "AI PREVENTED OVERLOAD"
      : totalGenerated >= totalConsumed
        ? "GRID OPERATING EFFICIENTLY"
        : "HIGH GRID LOAD DETECTED",
  };
}

export default function useEnergy() {
  const [homes, setHomes] = useState([]);
  const [trades, setTrades] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [cityImpact, setCityImpact] = useState(null);
  const [weather, setWeather] = useState("Sunny");
  const [gridLoad, setGridLoad] = useState(72);
  const [liveSimulation, setLiveSimulation] = useState(true);
  const [status, setStatus] = useState("loading");

  const engine = useMemo(
    () => runEnergyDecisionEngine(homes, weather, gridLoad, cityImpact),
    [homes, weather, gridLoad, cityImpact],
  );

  useEffect(() => {
    const fetchEnergy = () => {
      fetch(`${API_URL}/energy?weather=${weather}&gridLoad=${gridLoad}`)
        .then((res) => res.json())
        .then((data) => {
          setHomes(data.homes || []);
          setTrades(data.trades || []);
          setPredictions(data.predictions || []);
          setAlerts(data.alerts || []);
          setCityImpact(data.cityImpact || null);
          setStatus("ok");

          const totals = runEnergyDecisionEngine(
            data.homes || [],
            weather,
            gridLoad,
            data.cityImpact || null,
          );
          setChartData((prev) => [
            ...prev.slice(-9),
            {
              time: new Date().toLocaleTimeString(),
              generated: totals.totalGenerated,
              consumed: totals.totalConsumed,
            },
          ]);
        })
        .catch((error) => {
          console.error("Energy API error:", error);
          setStatus("error");
        });
    };

    if (!liveSimulation && homes.length > 0) return;

    fetchEnergy();

    if (!liveSimulation) return;

    const interval = setInterval(fetchEnergy, 3000);
    return () => clearInterval(interval);
  }, [weather, gridLoad, liveSimulation, homes.length]);

  return {
    engine,
    trades,
    chartData,
    predictions,
    alerts,
    weather,
    setWeather,
    gridLoad,
    setGridLoad,
    liveSimulation,
    setLiveSimulation,
    status,
  };
}
