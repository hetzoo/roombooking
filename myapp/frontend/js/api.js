async function getRooms() {
  const response = await fetch("/api/rooms");
  const rooms = await response.json();
  return rooms;
}

async function getRoomById(id) {
  const response = await fetch("/api/rooms/" + id);
  const room = await response.json();
  return room;
}

async function getBookings() {
  const response = await fetch("/api/bookings");
  const bookings = await response.json();
  return bookings;
}

async function createBooking(bookingData) {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });
  const result = await response.json();
  return result;
}

async function deleteBooking(id) {
  const response = await fetch("/api/bookings/" + id, {
    method: "DELETE",
  });
  const result = await response.json();
  return result;
}
