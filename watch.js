// Watch pages (homepage and /intelligence): the two small interactive demos.
// Both are sample data, labelled as such on the page. The first state of each is
// already in the HTML, so the page reads the same with scripts off.
(function () {
  function text(id, value) { var el = document.getElementById(id); if (el) el.textContent = value; }
  function pick(buttons, index, attr) {
    buttons.forEach(function (b, i) {
      b.classList.toggle('on', i === index);
      b.setAttribute(attr, i === index ? 'true' : 'false');
    });
  }

  // Homepage: "Go ahead, ask it something."
  var ASKS = [
 {
  "who": "Argus",
  "cls": "arg",
  "secs": "2 seconds",
  "a": "All 12 loads are moving. 11 are on time. One is running 20 minutes behind and already has a new dock time."
 },
 {
  "who": "Vigil",
  "cls": "vig",
  "secs": "3 seconds",
  "a": "No. I flagged a storm on Thursday and lined up a backup. You do not need to do anything."
 },
 {
  "who": "Argus",
  "cls": "arg",
  "secs": "1 second",
  "a": "Tomorrow at 6:10 a.m., 40 minutes early. The receiver has confirmed the dock."
 },
 {
  "who": "Herald",
  "cls": "her",
  "secs": "4 seconds",
  "a": "Done. One page, plain English, in their inbox now. I copied you."
 }
];
  var askButtons = Array.prototype.slice.call(document.querySelectorAll('[data-ask]'));
  askButtons.forEach(function (b, i) {
    b.addEventListener('click', function () {
      var a = ASKS[i];
      pick(askButtons, i, 'aria-pressed');
      var sen = document.getElementById('askSen'); if (sen) sen.className = 'sen ' + a.cls;
      text('askWho', a.who + ' \u00b7 answered in ' + a.secs);
      text('askText', a.a);
    });
  });

  // /intelligence: one load, start to finish.
  var STEPS = [
 {
  "pct": "4%",
  "sen": "arg",
  "who": "Argus",
  "role": "Sees everything",
  "head": "The watch starts the second you book.",
  "body": "Argus locks onto the load before the truck is even at the dock. From here on, it knows where your freight is and where it will be next.",
  "when": "Monday · 2:14 p.m.",
  "msg": "Your load is booked and already on watch. Here is your live link."
 },
 {
  "pct": "34%",
  "sen": "arg",
  "who": "Argus",
  "role": "Sees everything",
  "head": "A faster route, found while it rolls.",
  "body": "Argus spots a quicker way around a slowdown outside Birmingham and the arrival time moves up. Nobody had to ask.",
  "when": "Tuesday · 9:40 a.m.",
  "msg": "Good news. Your Dallas load is now arriving 40 minutes early."
 },
 {
  "pct": "58%",
  "sen": "vig",
  "who": "Vigil",
  "role": "Thinks ahead",
  "head": "The storm that never reached you.",
  "body": "Vigil sees weather building on Thursday, two days out, and lines up a backup plan before it can touch your delivery.",
  "when": "Tuesday · 11:05 a.m.",
  "msg": "Storm on Thursday. A backup is lined up. Nothing for you to do."
 },
 {
  "pct": "84%",
  "sen": "her",
  "who": "Herald",
  "role": "Tells you first",
  "head": "Everyone knows before anyone asks.",
  "body": "Herald tells you and your receiver at the same moment, in plain English, and confirms the dock so the truck is not left waiting.",
  "when": "Wednesday · 5:02 a.m.",
  "msg": "Arriving 6:10 a.m. Dock 4 is confirmed. Your receiver knows."
 },
 {
  "pct": "100%",
  "sen": "led",
  "who": "Ledger",
  "role": "Closes the loop",
  "head": "Delivered, documented, done.",
  "body": "Ledger gathers the delivery proof and the sensor record, sends the invoice and files it all where you can find it.",
  "when": "Wednesday · 7:15 a.m.",
  "msg": "Delivered. Proof, sensor record and invoice are in one place."
 }
];
  var stepButtons = Array.prototype.slice.call(document.querySelectorAll('[data-step]'));
  stepButtons.forEach(function (b, i) {
    b.addEventListener('click', function () {
      var s = STEPS[i];
      pick(stepButtons, i, 'aria-selected');
      var sen = document.getElementById('stepSen'); if (sen) sen.className = 'sen ' + s.sen;
      var bar = document.getElementById('stepBar'); if (bar) bar.style.width = s.pct;
      var dot = document.getElementById('stepDot'); if (dot) dot.style.left = s.pct;
      text('stepWho', s.who); text('stepRole', s.role); text('stepHead', s.head);
      text('stepBody', s.body); text('stepWhen', s.when); text('stepMsg', s.msg);
    });
  });
})();
