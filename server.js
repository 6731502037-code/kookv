const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

let bookings = {}; 
// key = slot

// 📌 จอง
app.post("/book", (req, res) => {
  const { name, slot, date } = req.body;

  if (bookings[slot]) {
    return res.json({ ok: false, msg: "ช่องนี้ถูกจองแล้ว" });
  }

  bookings[slot] = {
    name,
    slot,
    date,
    time: Date.now()
  };

  res.json({ ok: true });
});

// ❌ ยกเลิก
app.post("/cancel", (req, res) => {
  const { slot, name } = req.body;

  if (bookings[slot] && bookings[slot].name === name) {
    delete bookings[slot];
    return res.json({ ok: true });
  }

  res.json({ ok: false });
});

// 📋 ดูทั้งหมด
app.get("/slots", (req, res) => {
  res.json(bookings);
});

app.listen(3000, () => console.log("http://localhost:3000"));