const form = document.getElementById("leadForm");

const leadsContainer =
  document.getElementById("leadsContainer");


// ADD LEAD
form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const lead = {

    name: document.getElementById("name").value,

    email: document.getElementById("email").value,

    phone: document.getElementById("phone").value,

    status: "New"

  };

  await fetch("http://localhost:5000/api/leads/add", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(lead)

  });

  form.reset();

  loadLeads();

});


// LOAD LEADS
async function loadLeads() {

  const response =
    await fetch("http://localhost:5000/api/leads");

  const leads = await response.json();


  // ANALYTICS
  document.getElementById("totalLeads").innerText =
    leads.length;

  document.getElementById("convertedLeads").innerText =
    leads.filter(
      lead => lead.status === "Converted"
    ).length;


  // CLEAR CONTAINER
  leadsContainer.innerHTML = "";


  // DISPLAY LEADS
  leads.forEach((lead) => {

    leadsContainer.innerHTML += `

      <div class="lead-card">

        <h3>${lead.name}</h3>

        <p>${lead.email}</p>

        <p>${lead.phone}</p>

        <p>
          Status:
          <span class="status">
            ${lead.status}
          </span>
        </p>

        <button
          onclick="updateStatus('${lead._id}','Contacted')"
        >
          Contacted
        </button>

        <button
          onclick="updateStatus('${lead._id}','Converted')"
        >
          Converted
        </button>

      </div>

    `;

  });

}


// UPDATE STATUS
async function updateStatus(id, status) {

  await fetch(`http://localhost:5000/api/leads/${id}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({ status })

  });

  loadLeads();

}


// SEARCH LEADS
function searchLeads() {

  const input =
    document.getElementById("search")
    .value
    .toLowerCase();

  const cards =
    document.querySelectorAll(".lead-card");

  cards.forEach((card) => {

    if (
      card.innerText
      .toLowerCase()
      .includes(input)
    ) {

      card.style.display = "block";

    }
    else {

      card.style.display = "none";

    }

  });

}


// INITIAL LOAD
loadLeads();