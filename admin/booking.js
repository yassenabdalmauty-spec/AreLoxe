let bookings = [
  {
    id: "#63211",
    name: "Ahmed Ali",
    route: "DXB → LHR",
    date: "12 Apr 2024",
    status: "Confirmed"
  },
  {
    id: "#63212",
    name: "Sara Khaled",
    route: "CAI → JFK",
    date: "13 Apr 2024",
    status: "Pending"
  },
  {
    id: "#63213",
    name: "Mona Adel",
    route: "AMM → IST",
    date: "10 Apr 2024",
    status: "Cancelled"
  }
];

function renderTable() {
  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";

  bookings.forEach((b, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${b.id}</td>
        <td>${b.name}</td>
        <td>${b.route}</td>
        <td>${b.date}</td>
        <td class="${b.status.toLowerCase()}">${b.status}</td>
        <td>
          <button class="view" onclick="viewBooking(${index})">View</button>
          <button class="view" onclick="cancelBooking(${index})">Cancel</button>
        </td>
      </tr>
    `;
  });
}

function viewBooking(index) {
  const b = bookings[index];
  alert(
    `Booking Details:\n
Passenger: ${b.name}
Route: ${b.route}
Date: ${b.date}
Status: ${b.status}`
  );
}

function cancelBooking(index) {
  if (bookings[index].status === "Cancelled") {
    alert("Booking already cancelled ❌");
    return;
  }

  const confirmCancel = confirm("Are you sure you want to cancel this booking?");
  if (confirmCancel) {
    bookings[index].status = "Cancelled";
    renderTable();
  }
}

document.querySelector(".add-btn").addEventListener("click", () => {
  const name = prompt("Passenger Name:");
  const route = prompt("Route (e.g. CAI → DXB):");
  const date = prompt("Date:");

  if (!name || !route || !date) {
    alert("All fields are required ❗");
    return;
  }

  bookings.push({
    id: "#63" + Math.floor(Math.random() * 1000),
    name,
    route,
    date,
    status: "Pending"
  });

  renderTable();
});
renderTable();