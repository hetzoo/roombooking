async function fillRoomDropdown() {
  const roomSelect = document.getElementById("room-select");
  const rooms = await getRooms();

  for (let i = 0; i < rooms.length; i++) {
    const option = document.createElement("option");
    option.value = rooms[i].id;
    option.textContent = rooms[i].name + " (" + rooms[i].capacity + " people)";
    roomSelect.appendChild(option);
  }
}

function showMessage(text, type) {
  const message = document.getElementById("form-status");
  message.textContent = text;
  message.className = "status-message " + type;
}

async function submitBooking(event) {
  event.preventDefault();

  const bookingData = {
    roomId: document.getElementById("room-select").value,
    clubName: document.getElementById("club-name").value,
    date: document.getElementById("date").value,
    startTime: document.getElementById("start-time").value,
    endTime: document.getElementById("end-time").value,
    purpose: document.getElementById("purpose").value,
  };

  if (bookingData.endTime <= bookingData.startTime) {
    showMessage("End time must be after start time.", "error");
    return;
  }

  const result = await createBooking(bookingData);

  if (result.error) {
    showMessage(result.error, "error");
  } else {
    showMessage("Your room is booked!", "success");
    document.getElementById("booking-form").reset();
  }
}

fillRoomDropdown();
document.getElementById("booking-form").addEventListener("submit", submitBooking);
