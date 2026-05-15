const form = document.getElementById("leadForm");
const leadsContainer = document.getElementById("leadsContainer");

let leads = [];

// ADD LEAD
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const lead = {
    id: Date.now(),
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    status: "New"
  };

  leads.push(lead);

  displayLeads();

  form.reset();
});


// DISPLAY LEADS
function displayLeads() {

  leadsContainer.innerHTML = "";

  // ANALYTICS
  document.getElementById("totalLeads").innerText = leads.length;

  document.getElementById("convertedLeads").innerText =
    leads.filter(lead => lead.status === "Converted").length;

  leads.forEach((lead) => {

    leadsContainer.innerHTML += `
      <div class="lead-card">

        <h3>${lead.name}</h3>
        <p>${lead.email}</p>
        <p>${lead.phone}</p>

        <p>
          Status:
          <span class="status">${lead.status}</span>
        </p>

        <button onclick="updateStatus(${lead.id}, 'Contacted')">
          Contacted
        </button>

        <button onclick="updateStatus(${lead.id}, 'Converted')">
          Converted
        </button>

      </div>
    `;
  });
}


// UPDATE STATUS
function updateStatus(id, status) {

  leads = leads.map((lead) =>
    lead.id === id ? { ...lead, status } : lead
  );

  displayLeads();
}


// SEARCH LEADS
function searchLeads() {

  const input = document
    .getElementById("search")
    .value
    .toLowerCase();

  const cards = document.querySelectorAll(".lead-card");

  cards.forEach((card) => {
    if (card.innerText.toLowerCase().includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}