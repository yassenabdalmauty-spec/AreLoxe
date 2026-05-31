const tableBody = document.querySelector("tbody");
const searchInput = document.querySelector(".filters input");
const addBtn = document.querySelector(".add-btn");

let flights = [
  {
    no: "QR102",
    airline: "Qatar Airways",
    route: "Dubai → Doha",
    departure: "10 Apr 2024",
    arrival: "On Time",
    status: "time"
  },
  {
    no: "BA215",
    airline: "British Airways",
    route: "CAI → JFK",
    departure: "09 Apr 2024",
    arrival: "Delayed",
    status: "delay"
  },
  {
    no: "EK204",
    airline: "Emirates",
    route: "DXB → CDG",
    departure: "08 Apr 2024",
    arrival: "Confirmed",
    status: "ok"
  }
];

// Render Table
function renderTable(data) {
  tableBody.innerHTML = "";

  data.forEach((flight, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${flight.no}</td>
        <td>${flight.airline}</td>
        <td>${flight.route}</td>
        <td>${flight.departure}</td>
        <td>${flight.arrival}</td>
        <td><span class="status ${flight.status}">${flight.arrival}</span></td>
        <td>
          <button class="btn edit" onclick="editFlight(${index})">Edit</button>
          <button class="btn delete" onclick="deleteFlight(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

renderTable(flights);

// Search
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = flights.filter(f =>
    f.no.toLowerCase().includes(value) ||
    f.airline.toLowerCase().includes(value) ||
    f.route.toLowerCase().includes(value)
  );
  renderTable(filtered);
});

// Add Flight
addBtn.addEventListener("click", () => {
  const no = prompt("Flight Number:");
  const airline = prompt("Airline:");
  const route = prompt("Route:");
  const departure = prompt("Departure Date:");
  const arrival = prompt("Status (On Time / Delayed / Confirmed):");

  if (!no || !airline) return;

  let statusClass =
    arrival === "Delayed" ? "delay" :
    arrival === "Confirmed" ? "ok" : "time";

  flights.push({
    no,
    airline,
    route,
    departure,
    arrival,
    status: statusClass
  });

  renderTable(flights);
});

// Delete
function deleteFlight(index) {
  if (confirm("Are you sure?")) {
    flights.splice(index, 1);
    renderTable(flights);
  }
}

// Edit
function editFlight(index) {
  const flight = flights[index];

  flight.no = prompt("Flight Number:", flight.no);
  flight.airline = prompt("Airline:", flight.airline);
  flight.route = prompt("Route:", flight.route);
  flight.departure = prompt("Departure:", flight.departure);
  flight.arrival = prompt("Status:", flight.arrival);

  flight.status =
    flight.arrival === "Delayed" ? "delay" :
    flight.arrival === "Confirmed" ? "ok" : "time";

  renderTable(flights);
}
