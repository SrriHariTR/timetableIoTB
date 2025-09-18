const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors()); // allow frontend to fetch

// Sample timetable data
const timetable = {
  Monday: [
    { start: "08:10", end: "09:00", subject: "Distributed Computing" },
    { start: "09:00", end: "09:50", subject: "AI Lab" },
    { start: "09:50", end: "10:40", subject: "AI Lab" },
    { start: "10:40", end: "11:00", subject: "BREAK" },
    { start: "11:00", end: "11:50", subject: "AI Lab" },
    { start: "11:50", end: "12:40", subject: "AI" },
    { start: "12:40", end: "13:40", subject: "LUNCH" },
    { start: "13:40", end: "14:40", subject: "Self-learning" },
    { start: "14:40", end: "15:30", subject: "Self-learning" },
  ],
  Tuesday: [
    { start: "08:10", end: "09:00", subject: "Self-learning" },
    { start: "09:00", end: "09:50", subject: "AI" },
    { start: "09:50", end: "10:40", subject: "Self-learning" },
    { start: "10:40", end: "11:00", subject: "BREAK" },
    { start: "11:00", end: "11:50", subject: "Self-learning" },
    { start: "11:50", end: "12:40", subject: "Data Preprocessing" },
    { start: "12:40", end: "13:40", subject: "LUNCH" },
    { start: "13:40", end: "14:40", subject: "Calculus & Numerical Methods" },
    { start: "14:40", end: "15:30", subject: "Self-learning" },
  ],
  Wednesday: [
    { start: "08:10", end: "09:00", subject: "Data Preprocessing" },
    { start: "09:00", end: "09:50", subject: "Calculus & Numerical Methods" },
    { start: "09:50", end: "10:40", subject: "Calculus & Numerical Methods" },
    { start: "10:40", end: "11:00", subject: "BREAK" },
    { start: "11:00", end: "11:50", subject: "AI" },
    { start: "11:50", end: "12:40", subject: "Mentoring" },
    { start: "12:40", end: "13:40", subject: "LUNCH" },
    { start: "13:40", end: "14:40", subject: "Guest Lec" },
    { start: "14:40", end: "15:30", subject: "Guest Lec" },
  ],
  Thursday: [
    { start: "08:10", end: "09:00", subject: "Software & Programming in IoT" },
    { start: "09:00", end: "09:50", subject: "Software & Programming in IoT" },
    { start: "09:50", end: "10:40", subject: "Web Technologies" },
    { start: "10:40", end: "11:00", subject: "BREAK" },
    { start: "11:00", end: "11:50", subject: "Distributed Computing" },
    { start: "11:50", end: "12:40", subject: "Self-learning" },
    { start: "12:40", end: "13:40", subject: "LUNCH" },
    {
      start: "13:40",
      end: "14:40",
      subject: "Software & Programming in IoT Lab",
    },
    {
      start: "14:40",
      end: "15:30",
      subject: "Software & Programming in IoT Lab",
    },
  ],
  Friday: [
    { start: "08:10", end: "09:00", subject: "Web Technologies" },
    { start: "09:00", end: "09:50", subject: "Web Technologies" },
    { start: "09:50", end: "10:40", subject: "Data Preprocessing" },
    { start: "10:40", end: "11:00", subject: "BREAK" },
    { start: "11:00", end: "11:50", subject: "Self-learning" },
    { start: "11:50", end: "12:40", subject: "Web Technologies Lab" },
    { start: "12:40", end: "13:40", subject: "LUNCH" },
    { start: "13:40", end: "14:40", subject: "Web Technologies Lab" },
    { start: "14:40", end: "15:30", subject: "Web Technologies Lab" },
  ],
};

// API endpoint
app.get("/", (req, res) => {
  res.json(timetable);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
