let totalEnergy = 0;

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

    document.getElementById("totalEnergy").innerText =
        "Total Energy: " + totalEnergy.toFixed(2) + " kWh";

    // Simple Sri Lanka estimation (Rs. 25 per kWh approx)
    let bill = totalEnergy * 25;

    document.getElementById("estimatedBill").innerText =
        "Estimated Bill: Rs. " + bill.toFixed(2);
}
