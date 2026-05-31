const data = [
  {
    title: "An Unforgettable Honeymoon",
    text: "Our honeymoon was perfect and well organized.",
    name: "Emma Lucas",
    date: "Aug 14, 2024 · 3:51 PM",
    img: "gril.jpg"
  },
  {
    title: "A Solo Adventure of a Lifetime",
    text: "I was nervous at first, but it was amazing.",
    name: "Alex Mendez",
    date: "June 8, 2024 · 8:51 PM",
    img: "boy.jpg"
  },
  {
    title: "Nature Like Never Before",
    text: "Mountains and lakes were breathtaking.",
    name: "Liam Ava",
    date: "Aug 4, 2024 · 2:51 PM",
    img: "gril1.jpg"
  },
  {
    title: "A Perfect Weekend Escape",
    text: "Short trip but full of fun.",
    name: "Noah Parker",
    date: "Oct 2, 2024 · 6:20 PM",
    img: "boy1.jpg"
  },
  {
    title: "Memories That Last Forever",
    text: "One of the best experiences ever.",
    name: "Sophia Reed",
    date: "Nov 18, 2024 · 4:05 PM",
    img: "gril2.jpg"
  },
  {
    title: "A Perfect Weekend Escape",
    text: "Short trip but full of fun and relaxation.Everything was smooth.",
    name: "Noah Parker",
    date: "Oct 2, 2024 · 6:20 PM",
    img: "boy3.jpg"
  },
  {
    title: "A Journey of Inner Peace",
    text: "Perfect place to relax and recharge.",
    name: "Emma Lucas",
    date: "Jan 8, 2024 · 3:51 PM",
    img: "boy2.jpg"

  },
  {
    title: "Memories That Will Last Forever",
    text: "One of the best experiences I’ve ever had.Highly recommended.",
    name: "Sophia Reed",
    date: "Nov 18, 2024 · 4:05 PM",
    img: "gril3.jpg"

  }
];

const cards = document.getElementById("cards");

data.forEach(item => {
  cards.innerHTML += `
    <div class="card">
      <h3>${item.title}</h3>
      <p>${item.text}</p>
      <div class="stars">⭐ ⭐ ⭐ ⭐ ⭐</div>
      <div class="footer">
        <img src="${item.img}">
        <div>
          <div class="name">${item.name}</div>
          <div class="date">${item.date}</div>
        </div>
      </div>
    </div>
  `;
});
