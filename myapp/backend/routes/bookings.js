const express = require("express");
const jsonStore = require("../utils/jsonStore");

const router = express.Router();

router.get("/", function (req, res) {
  const bookings = jsonStore.readData("bookings.json");
  res.json(bookings);
});

router.post("/", function (req, res) {
  const roomId = req.body.roomId;
  const clubName = req.body.clubName;
  const date = req.body.date;
  const startTime = req.body.startTime;
  const endTime = req.body.endTime;
  const purpose = req.body.purpose;

  if (!roomId || !clubName || !date || !startTime || !endTime) {
    res.status(400).json({ error: "Please fill in all the fields." });
    return;
  }

  if (endTime <= startTime) {
    res.status(400).json({ error: "End time must be after start time." });
    return;
  }

  const bookings = jsonStore.readData("bookings.json");

  for (let i = 0; i < bookings.length; i++) {
    const other = bookings[i];

    if (other.roomId === roomId && other.date === date) {
      if (startTime < other.endTime && endTime > other.startTime) {
        res.status(409).json({ error: "That room is already booked at that time." });
        return;
      }
    }
  }

  const newBooking = {
    id: Date.now().toString(),
    roomId: roomId,
    clubName: clubName,
    date: date,
    startTime: startTime,
    endTime: endTime,
    purpose: purpose,
  };

  bookings.push(newBooking);
  jsonStore.writeData("bookings.json", bookings);

  res.status(201).json(newBooking);
});

router.delete("/:id", function (req, res) {
  const bookings = jsonStore.readData("bookings.json");
  const bookingsToKeep = [];
  let found = false;

  for (let i = 0; i < bookings.length; i++) {
    if (bookings[i].id === req.params.id) {
      found = true;
    } else {
      bookingsToKeep.push(bookings[i]);
    }
  }

  if (!found) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }

  jsonStore.writeData("bookings.json", bookingsToKeep);
  res.json({ message: "Booking canceled" });
});

module.exports = router;
