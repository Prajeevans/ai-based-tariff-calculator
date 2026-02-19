import React, { useState, useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import "./App.css";

function App() {
  const [devices, setDevices] = useState([]);
  const [device, setDevice] = useState("");
  const [power, setPower] = useState("");
  const [hours, setHours] = useState("");
  const [days, setDays] = useState("");

  const chartRef = useRef(null);
  const [chartInstance, setChartInstance] = useState(null);

  // Calculate total energy
  const totalEnergy = devices.reduce((sum, d) => sum + d.energy, 0);

  // Add new device
  const addDevice = () => {
    if (!device || !power || !hours || !days) return;

    const energy = (Number(power) * Number(hours) * Number(days)) / 1000;

    setDevices([...devices, { device, energy }]);

    setDevice("");
    setPower("");
    setHours("");
    setDays("");
  };

  // Delete device
  const deleteDevice = (index) => {
    const updated = devices.filter((_, i) => i !== index);
    setDevices(updated);
  };

  // Bill calculation (Sri Lanka slab)
  const calculateBill = (units) => {
    if (units <= 30) return units * 8;
    if (units <= 60) return 30*8 + (units-30)*10;
    if (units <= 90) return 30*8 + 30*10 + (units-60)*16;
    if (units <= 120) return 30*8 + 30*10 + 30*16 + (units-90)*50;
    return 30*8 + 30*10 + 30*16 + 30*50 + (units-120)*75;
  };

  // Energy suggestion
  const giveSuggestion = (units) => {
    if (units < 60) return "Good usage 👍 Keep maintaining efficient consumption.";
    if (units < 120) return "Moderate usage ⚠ Consider reducing AC or high power devices.";
    return "High consumption 🚨 Try energy-saving bulbs and reduce heavy appliances usage.";
  };

  // Update Chart whenever devices change
  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance) {
      chartInstance.destroy();
    }

    const newChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: devices.map(d => d.device),
        datasets: [
          {
            label: "Energy Consumption (kWh)",
            data: devices.map(d => d.energy),
            backgroundColor: "rgba(0, 198, 255, 0.6)",
            borderColor: "rgba(0, 198, 255, 1)",
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: { beginAtZero: true }
        }
      }
    });

    setChartInstance(newChart);

  }, [devices]);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Smart Energy Monitoring ⚡</h1>

      <div style={{ margin: "20px" }}>
        <input value={device} onChange={e=>setDevice(e.target.value)} placeholder="Device" />
        <input type="number" value={power} onChange={e=>setPower(e.target.value)} placeholder="Power (W)" />
        <input type="number" value={hours} onChange={e=>setHours(e.target.value)} placeholder="Hours/Day" />
        <input type="number" value={days} onChange={e=>setDays(e.target.value)} placeholder="Days/Month" />
        <button onClick={addDevice}>Add Device</button>
      </div>

      <h3>Total Energy: {totalEnergy.toFixed(2)} kWh</h3>
      <h3>Estimated Bill: Rs. {calculateBill(totalEnergy).toFixed(2)}</h3>
      <h3>{giveSuggestion(totalEnergy)}</h3>

      <table border="1" style={{ margin: "auto", minWidth: "400px" }}>
        <thead>
          <tr>
            <th>Device</th>
            <th>Energy (kWh)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((d, i) => (
            <tr key={i}>
              <td>{d.device}</td>
              <td>{d.energy.toFixed(2)}</td>
              <td><button onClick={() => deleteDevice(i)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      <canvas ref={chartRef} style={{ maxWidth: "600px", marginTop: "30px" }}></canvas>
    </div>
  );
}

export default App;
