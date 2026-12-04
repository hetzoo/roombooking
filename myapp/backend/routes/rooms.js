const express = require("express");
const jsonStore = require("../utils/jsonStore");

const router = express.Router();

router.get("/", function (req, res) {
  const rooms = jsonStore.readData("rooms.json");
  res.json(rooms);
});

router.get("/:id", function (req, res) {
  const rooms = jsonStore.readData("rooms.json");

  for (let i = 0; i < rooms.length; i++) {
    if (rooms[i].id === req.params.id) {
      res.json(rooms[i]);
      return;
    }
  }

  res.status(404).json({ error: "Room not found" });
});

module.exports = router;
