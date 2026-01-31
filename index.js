const express = require("express");
const app = express();

app.use(express.json());

let events = [];
let registrations = [];

app.get("/", (req, res) => {
  res.send("Event Registration System Working");
});

app.post("/event", (req, res) => {
  events.push(req.body);
  res.send("Event added successfully");
});

app.get("/events", (req, res) => {
  res.json(events);
});

app.post("/register", (req, res) => {
  registrations.push(req.body);
  res.send("Registered successfully");
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
