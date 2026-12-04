async function showBookings() {
  const bookingsList = document.getElementById("bookings-list");
  const bookings = await getBookings();
  const rooms = await getRooms();

  if (bookings.length === 0) {
    bookingsList.innerHTML = "<p>There are no bookings yet.</p>";
    return;
  }

  bookingsList.innerHTML = "";

  for (let i = 0; i < bookings.length; i++) {
    const booking = bookings[i];
    const roomName = findRoomName(rooms, booking.roomId);
    const card = makeBookingCard(booking, roomName);
    bookingsList.appendChild(card);
  }
}

function findRoomName(rooms, roomId) {
  for (let i = 0; i < rooms.length; i++) {
    if (rooms[i].id === roomId) {
      return rooms[i].name;
    }
  }
  return roomId;
}

function makeBookingCard(booking, roomName) {
  const card = document.createElement("div");
  card.className = "booking-item";

  const details = document.createElement("div");
  details.className = "booking-details";

  const title = document.createElement("h3");
  title.textContent = roomName;

  const club = document.createElement("p");
  club.textContent = booking.clubName;

  const time = document.createElement("p");
  time.textContent = booking.date + ", " + booking.startTime + " - " + booking.endTime;

  const purpose = document.createElement("p");
  purpose.textContent = booking.purpose;

  details.appendChild(title);
  details.appendChild(club);
  details.appendChild(time);
  details.appendChild(purpose);

  const cancelButton = document.createElement("button");
  cancelButton.textContent = "Cancel";
  cancelButton.addEventListener("click", function () {
    cancelBooking(booking.id);
  });

  card.appendChild(details);
  card.appendChild(cancelButton);

  return card;
}

async function cancelBooking(bookingId) {
  await deleteBooking(bookingId);
  showBookings();
}

showBookings();
