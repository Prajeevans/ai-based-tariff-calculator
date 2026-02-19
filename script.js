let totalEnergy = 0;
let deviceNames = [];
let deviceEnergies = [];

// ================= ADD DEVICE =================
function addDevice() {

  let device = document.getElementById("device").value;
  let power = parseFloat(document.getElementById("power").value);
  let hours = parseFloat(document.getElementById("hours").value);
  let days = parseFloat(document.getElementById("days").value);

  if (!device || !power || !hours || !days) {
    alert("Please fill all fields");
    return;
  }

  let energy = (power * hours * days) / 1000;
  totalEnergy += energy;

  let table = document.getElementById("deviceTable");

  let row = table.insertRow();
  row.insertCell(0).innerText = device;
  row.insertCell(1).innerText = energy.toFixed(2);

  let deleteCell = row.insertCell(2);
  let btn = document.createElement("button");
  btn.innerText = "Delete";

  btn.onclick = function () {

    totalEnergy -= energy;
    row.remove();

    let index = deviceNames.indexOf(device);
    deviceNames.splice(index, 1);
    deviceEnergies.splice(index, 1);

    updateChart();
    updateSummary();
  };

  deleteCell.appendChild(btn);

  deviceNames.push(device);
  deviceEnergies.push(energy);

  updateChart();
  updateSummary();
}


// ================= BILL CALCULATION =================
function calculateBill(units) {

  let bill = 0;

  if (units <= 30) {
    bill = units * 8;
  }
  else if (units <= 60) {
    bill = 30 * 8 + (units - 30) * 10;
  }
  else if (units <= 90) {
    bill = 30 * 8 + 30 * 10 + (units - 60) * 16;
  }
  else if (units <= 120) {
    bill = 30 * 8 + 30 * 10 + 30 * 16 + (units - 90) * 50;
  }
  else {
    bill = 30 * 8 + 30 * 10 + 30 * 16 + 30 * 50 + (units - 120) * 75;
  }

  return bill;
}


// ================= CHART =================
let ctx = document.getElementById("energyChart").getContext("2d");

let chart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: deviceNames,
    datasets: [{
      label: "Energy Consumption (kWh)",
      data: deviceEnergies
    }]
  }
});

function updateChart() {
  chart.data.labels = deviceNames;
  chart.data.datasets[0].data = deviceEnergies;
  chart.update();
}


// ================= SUGGESTION =================
function giveSuggestion(units) {

  if (units < 60) {
    return "Good usage 👍 Keep maintaining efficient consumption.";
  }
  else if (units < 120) {
    return "Moderate usage ⚠ Consider reducing AC or high power devices.";
  }
  else {
    return "High consumption 🚨 Try energy-saving bulbs and reduce heavy appliances usage.";
  }
}


// ================= SUMMARY UPDATE =================
function updateSummary() {

  document.getElementById("totalEnergy").innerText =
    "Total Energy: " + totalEnergy.toFixed(2) + " kWh";

  let bill = calculateBill(totalEnergy);

  document.getElementById("estimatedBill").innerText =
    "Estimated Bill: Rs. " + bill.toFixed(2);

  let suggestion = giveSuggestion(totalEnergy);

  document.getElementById("suggestion").innerText = suggestion;
}
