
let allLeads = [];

async function loadLeads() {
    try {
        const token = sessionStorage.getItem("leadflow_token");

        const response = await fetch(`${API_BASE}/leads`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch leads");
        }

        allLeads = await response.json();

        displayLeads(allLeads);

    } catch (error) {
        console.error("Error loading leads:", error);

        document.getElementById("leadsTable").innerHTML =
            `<tr><td colspan="6">Could not load leads.</td></tr>`;
    }
}

// Display leads in the table
function displayLeads(leads) {
    const table = document.getElementById("leadsTable");

    if (leads.length === 0) {
        table.innerHTML =
            `<tr><td colspan="6">No leads found.</td></tr>`;
        return;
    }

    table.innerHTML = leads.map(lead => `
        <tr>
            <td>${escapeHtml(lead.full_name)}</td>
            <td>${escapeHtml(lead.company)}</td>
            <td>${escapeHtml(lead.email)}</td>
            <td>${escapeHtml(lead.phone || "N/A")}</td>

            <td>
                <span class="${escapeHtml(lead.status.toLowerCase())}">
                    ${escapeHtml(lead.status)}
                </span>
            </td>

            <td>
                <a href="lead-details.html?id=${lead.id}" class="edit-btn">
                    <i class="fa-solid fa-eye"></i>
                </a>

                <button class="delete-btn" onclick="deleteLead(${lead.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join("");
}

// Search leads
document.getElementById("searchInput").addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();

    const filteredLeads = allLeads.filter(lead =>
        lead.full_name.toLowerCase().includes(searchTerm) ||
        lead.company.toLowerCase().includes(searchTerm) ||
        lead.email.toLowerCase().includes(searchTerm)
    );

    displayLeads(filteredLeads);
});

// delete a lead
async function deleteLead(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this lead?"
    );

    if (!confirmed) return;

    try {
        const token = sessionStorage.getItem("leadflow_token");

        const response = await fetch(`${API_BASE}/leads/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Failed to delete lead");
        }

        alert("Lead deleted successfully!");

        await loadLeads();

    } catch (error) {
        console.error(error);
        alert("Could not delete lead.");
    }
}

// escape HTML
function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value ?? "";
    return div.innerHTML;
}

// load leads when page opens
loadLeads();
