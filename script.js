// Simulated toilet data
const toilets = [
  { id: 1, name: "Toilet #1", status: "clean", lastUser: "Riya Sharma", issue: "None" },
  { id: 2, name: "Toilet #2", status: "dirty", lastUser: "Amit Das", issue: "Gutkha stain detected" },
  { id: 3, name: "Toilet #3", status: "clean", lastUser: "Rahul Sen", issue: "None" },
  { id: 4, name: "Toilet #4", status: "dirty", lastUser: "Priya Mehta", issue: "Plastic bottle found" }
];

// LOGIN PAGE FUNCTION
function login() {
  const id = document.getElementById("cleanerID").value.trim();
  if (id) {
    localStorage.setItem("cleanerID", id);
    window.location.href = "toilets.html";
  } else {
    alert("Please enter a valid Cleaner ID!");
  }
}

// TOILET LIST PAGE
if (window.location.pathname.includes("toilets.html")) {
  const cleaner = localStorage.getItem("cleanerID");
  document.getElementById("cleanerName").textContent = `Logged in as: ${cleaner}`;

  const list = document.getElementById("toiletList");
  toilets.forEach(t => {
    const div = document.createElement("div");
    div.classList.add("toilet-card");
    div.innerHTML = `
      <h3>${t.name}
        <span class="status ${t.status === 'clean' ? 'clean' : 'dirty'}">
          ${t.status.toUpperCase()}
        </span>
      </h3>
      <p><b>Last user:</b> ${t.lastUser}</p>
    `;
    div.onclick = () => {
      localStorage.setItem("selectedToilet", JSON.stringify(t));
      window.location.href = "details.html";
    };
    list.appendChild(div);
  });
}

// TOILET DETAILS PAGE
if (window.location.pathname.includes("details.html")) {
  const toilet = JSON.parse(localStorage.getItem("selectedToilet"));
  const detailsDiv = document.getElementById("details");
  const fixBtn = document.getElementById("fixBtn");

  detailsDiv.innerHTML = `
    <h2>${toilet.name}</h2>
    <p><b>Status:</b> ${toilet.status.toUpperCase()}</p>
    <p><b>Last User:</b> ${toilet.lastUser}</p>
    <p><b>Issue:</b> ${toilet.issue}</p>
  `;

  if (toilet.status === "clean") fixBtn.style.display = "none";

  window.markFixed = function () {
    toilet.status = "clean";
    toilet.issue = "Resolved";
    alert("✅ Toilet marked as fixed!");
    window.location.href = "toilets.html";
  };
}
