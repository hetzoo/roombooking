async function showRooms() {
  const roomList = document.getElementById("room-list");
  const rooms = await getRooms();

  if (rooms.length === 0) {
    roomList.innerHTML = "<p>No rooms available.</p>";
    return;
  }

  let html = "";

  for (let i = 0; i < rooms.length; i++) {
    html = html + makeRoomCard(rooms[i]);
  }

  roomList.innerHTML = html;
}

function makeRoomCard(room) {
  let equipmentList = "";

  for (let i = 0; i < room.equipment.length; i++) {
    equipmentList = equipmentList + "<li>" + room.equipment[i] + "</li>";
  }

  let foodBadge = "";

  if (room.foodAllowed) {
    foodBadge = '<span class="badge food-yes">Food Allowed</span>';
  } else {
    foodBadge = '<span class="badge food-no">No Food</span>';
  }

  return (
    '<div class="room-card">' +
    "<h3>" + room.name + "</h3>" +
    "<p><strong>Capacity:</strong> " + room.capacity + " people</p>" +
    "<p><strong>Equipment:</strong></p>" +
    "<ul>" + equipmentList + "</ul>" +
    foodBadge +
    "</div>"
  );
}

showRooms();
