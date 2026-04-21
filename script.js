let selected = null;
let myBooking = null;
let nameUser = "";

// 🟣 เข้าเว็บ
function start() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("main").style.display = "block";
  load();
}

// 🗺 grid
function renderGrid(data) {

  let grid = document.getElementById("grid");
  grid.innerHTML = "";

  for (let i = 1; i <= 20; i++) {

    let div = document.createElement("div");
    div.className = "slot";

    let b = data[i];

    if (b) {
      div.classList.add("booked");
      div.innerHTML = "🟩 " + i;
    } else {
      div.innerHTML = i;
    }

    if (selected === i) {
      div.classList.add("selected");
    }

    div.onclick = () => {

      if (b) {
        alert("ช่องนี้ถูกจองแล้ว");
        return;
      }

      selected = i;

      document.getElementById("selectedBox").innerHTML =
        "🔴 คุณเลือกช่อง " + i;

      load();
    };

    grid.appendChild(div);
  }
}

// 🚗 จอง
function book() {

  nameUser = document.getElementById("name").value;

  fetch("/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: nameUser,
      slot: selected,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value
    })
  }).then(() => load());
}

// ❌ cancel
function cancel() {
  fetch("/cancel", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: nameUser })
  }).then(() => load());
}

// ⏱ countdown
function updateTimer(data) {

  let timer = document.getElementById("timer");

  if (!myBooking) {
    timer.innerHTML = "";
    return;
  }

  let now = Date.now();
  let end = myBooking.time + (3 * 60 * 60 * 1000);
  let diff = end - now;

  if (diff <= 0) {
    timer.innerHTML = "❌ หมดเวลา";
    return;
  }

  let m = Math.floor(diff / 60000);
  let s = Math.floor((diff % 60000) / 1000);

  timer.innerHTML = `⏱ เหลือเวลา ${m}:${s}`;
}

// 📋 list
function renderList(data) {

  let list = document.getElementById("list");
  list.innerHTML = "";

  myBooking = null;

  for (let k in data) {

    let b = data[k];

    if (b.name === nameUser) {
      myBooking = b;
    }

    let div = document.createElement("div");
    div.className = "box";

    div.innerHTML = `
      🅿️ ช่อง ${b.slot}<br>
      👤 ${b.name}<br>
      📅 ${b.date}
    `;

    list.appendChild(div);
  }

  updateTimer(data);
}

// 🔁 load
function load() {
  fetch("/slots")
    .then(res => res.json())
    .then(data => {
      renderGrid(data);
      renderList(data);
    });
}

setInterval(load, 2000);
load();