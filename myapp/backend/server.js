const express = require("express");
const path = require("path");

const roomsRouter = require("./routes/rooms");
const bookingsRouter = require("./routes/bookings");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "..", "frontend")));

app.use("/api/rooms", roomsRouter);
app.use("/api/bookings", bookingsRouter);

app.listen(PORT, function () {
  console.log("Server running at http://localhost:" + PORT);
});
