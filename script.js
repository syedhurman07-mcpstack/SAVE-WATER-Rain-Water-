// ===== Tutorial steps =====
const steps = [
  "Turn off the tap while brushing your teeth.",
  "Take a short shower or use a bucket.",
  "Fix leaking taps and pipes quickly.",
  "Wash clothes in full loads.",
  "Reuse clean leftover water for plants."
];
let step = 0;

// direction is 1 (Next) or -1 (Back)
function changeStep(direction = 0) {
  step = step + direction;
  if (step < 0) step = 0;
  if (step > steps.length - 1) step = steps.length - 1;
  document.getElementById("stepText").innerHTML = `Step ${step + 1} of ${steps.length}: ${steps[step]}`;
}
changeStep();

// ===== Water calculator =====
function calculate() {
  const shower = Number(document.getElementById("shower").value);
  const tap = Number(document.getElementById("tap").value);
  const result = document.getElementById("result");
  if (shower < 0 || tap < 0) {
    result.innerHTML = "Minutes cannot be negative.";
    return;
  }
  const litres = shower * 10 + tap * 6;
  const tip = litres > 100 ? "Try cutting your shower by 3 minutes." : "Good job, keep it low.";
  result.innerHTML = `You use about <strong>${litres} litres</strong> a day in shower and tap. ${tip}`;
}

// ===== Pledge =====
// closure: "names" stays private, and a Set stops duplicates
function makePledgeCounter() {
  const names = new Set();
  return (name) => {
    names.add(name.toLowerCase());
    return names.size;
  };
}
const addPledge = makePledgeCounter();

function takePledge() {
  const name = document.getElementById("name").value;
  const area = document.getElementById("area").value;
  const message = document.getElementById("message");
  if (name.length < 2 || area.length < 2) {
    message.innerHTML = "Please write your name and area (at least 2 letters).";
  } else {
    // a text node shows typed text safely (not as HTML)
    message.innerHTML = "";
    message.appendChild(document.createTextNode(`Shukriya ${name} from ${area}! Pledges in this visit: ${addPledge(name)}`));
    pledges.push(`${name} (${area})`);
    drawAdmin();
  }
  return false; // stops the page from reloading
}

// ===== Complaint writer =====
function makeReport() {
  const issue = document.getElementById("issue").value;
  const place = document.getElementById("place").value;
  const draft = document.getElementById("draft");
  if (place.length < 5) {
    draft.value = "Please write your street and a nearby landmark.";
    return;
  }
  draft.value = `Assalam o alaikum. Problem: ${issue}. Location: ${place}. Please fix it soon and share a complaint number. Shukriya.`;
  if (mapLink !== "") draft.value += ` Map: ${mapLink}`;
  reports.push(`${issue}: ${place} ${mapLink}`);
  drawAdmin();
}

// ===== GPS location (the browser asks the user for permission first) =====
// navigator.geolocation is a browser feature; it takes callback functions
let mapLink = "";

function getLocation() {
  const status = document.getElementById("gpsStatus");
  mapLink = "";
  if (!navigator.geolocation) {
    status.innerHTML = "This browser cannot share location. Write your address instead.";
    return;
  }
  status.innerHTML = "Getting your location...";
  navigator.geolocation.getCurrentPosition(
    ({coords}) => {
      const {latitude, longitude, accuracy} = coords;
      mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
      status.innerHTML = `Location added (within about ${Math.round(accuracy)} m). <a href="${mapLink}" target="_blank">Check on map</a>. Now press "Write my complaint".`;
    },
    () => {
      status.innerHTML = "Location not received. Allow permission, or just write your address.";
    },
    {enableHighAccuracy: true}
  );
}
