// SEARCH
function searchDestinations() {
  let input = document.getElementById("search").value.toLowerCase();
  let cards = document.querySelectorAll("#destinationList .card");

  cards.forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(input) ? "" : "none";
  });
}

// BOOKING + STORAGE
const daysInput = document.getElementById("days");
const livePrice = document.getElementById("livePrice");
const form = document.getElementById("bookingForm");
const confirmation = document.getElementById("confirmation");
const summary = document.getElementById("summary");

const PRICE_PER_DAY = 3000;

// LIVE PRICE UPDATE
if (daysInput) {
  daysInput.addEventListener("input", () => {
    let days = daysInput.value;
    livePrice.innerText = days
      ? `Total Price: ₹${days * PRICE_PER_DAY}`
      : "Total Price: ₹0";
  });
}

// BOOKING SUBMIT
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let destination = document.getElementById("destination").value;
    let days = document.getElementById("days").value;
    let totalPrice = days * PRICE_PER_DAY;

    // SAVE TO LOCAL STORAGE
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push({ name, destination, days, price: totalPrice });
    localStorage.setItem("bookings", JSON.stringify(bookings));

    // SHOW CONFIRMATION
    form.style.display = "none";
    confirmation.style.display = "block";

    summary.innerHTML = `
      <strong>Name:</strong> ${name}<br>
      <strong>Destination:</strong> ${destination}<br>
      <strong>Days:</strong> ${days}<br>
      <strong>Total Price:</strong> ₹${totalPrice}
    `;
  });
}


// HISTORY DISPLAY
const table = document.getElementById("historyTable");
if (table) {
  let data = JSON.parse(localStorage.getItem("bookings")) || [];
  data.forEach(b => {
    table.innerHTML += `
      <tr>
        <td>${b.name}</td>
        <td>${b.destination}</td>
        <td>${b.days}</td>
        <td>₹${b.price}</td>
      </tr>`;
  });
}

// SEARCH FUNCTION
function searchDestinations() {
  let input = document.getElementById("search").value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    card.style.display =
      card.innerText.toLowerCase().includes(input) ? "" : "none";
  });
}

// GO TO BOOKING WITH SELECTED DESTINATION
function goToBooking(destination) {
  window.location.href = "booking.html?destination=" + destination;
}

// AUTO-SELECT DESTINATION ON BOOKING PAGE
const params = new URLSearchParams(window.location.search);
const selectedDestination = params.get("destination");

if (selectedDestination) {
  const destinationSelect = document.getElementById("destination");
  if (destinationSelect) {
    destinationSelect.value = selectedDestination;
  }
}
