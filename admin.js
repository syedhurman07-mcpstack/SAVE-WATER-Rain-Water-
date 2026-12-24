// Demo admin. Change these two lines to your own account.
// Warning: anyone can read them in the source code, so never use a real password.
const ADMIN_EMAIL = "admin@harboond.pk";
const ADMIN_PASSWORD = "change-me-123";

// Records live in memory only. A page refresh clears them.
const pledges = [];
const reports = [];
let gamesWon = 0;
let gamesLost = 0;
let isAdmin = false;

function adminLogin() {
  const email = document.getElementById("adminEmail").value.toLowerCase();
  const password = document.getElementById("adminPass").value;
  if (email !== ADMIN_EMAIL.toLowerCase() || password !== ADMIN_PASSWORD) {
    document.getElementById("loginMsg").innerHTML = "Wrong email or password.";
    return false;
  }
  isAdmin = true;
  document.getElementById("adminPass").value = "";
  document.getElementById("loginMsg").innerHTML = "";
  showPanel(true);
  return false;
}

function adminLogout() {
  isAdmin = false;
  showPanel(false);
}

function showPanel(show) {
  document.getElementById("loginForm").style.display = show ? "none" : "block";
  document.getElementById("panel").style.display = show ? "block" : "none";
  if (show) {
    drawAdmin();
  } else {
    document.getElementById("pledgeList").innerHTML = "";
    document.getElementById("reportList").innerHTML = "";
  }
}

// typed text goes in as a text node, so it cannot run as code
function drawList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach((text, i) => {
    const row = document.createElement("li");
    const button = document.createElement("button");
    button.innerHTML = "Delete";
    button.onclick = () => {
      items.splice(i, 1);
      drawAdmin();
    };
    row.appendChild(document.createTextNode(text + " "));
    row.appendChild(button);
    const start = text.indexOf("https://www.google.com/maps?q=");
    if (id === "reportList" && start !== -1) {
      const link = document.createElement("a");
      link.href = text.slice(start);
      link.target = "_blank";
      link.innerHTML = " Open map";
      row.appendChild(link);
    }
    list.appendChild(row);
  });
}

function drawAdmin() {
  if (!isAdmin) return;
  document.getElementById("stats").innerHTML =
    `Pledges: ${pledges.length} | Complaints: ${reports.length} | Games won: ${gamesWon} | Lost: ${gamesLost}`;
  drawList("pledgeList", pledges);
  drawList("reportList", reports);
}

function publishNotice() {
  if (!isAdmin) return;
  const notice = document.getElementById("notice");
  const text = document.getElementById("noticeText").value;
  notice.innerHTML = "";
  notice.appendChild(document.createTextNode(text));
  notice.style.display = text === "" ? "none" : "block";
}
