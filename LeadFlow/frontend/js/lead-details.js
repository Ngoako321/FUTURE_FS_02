
async function loadLead() {

    if (!leadId) {
        els.name.textContent = "No lead selected";
        els.editBtn.style.display = "none";
        els.deleteBtn.style.display = "none";
        return;
    }

    try {

        const token = sessionStorage.getItem("leadflow_token");

        const response = await fetch(`${API_BASE}/leads/${encodeURIComponent(leadId)}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Could not fetch lead. Server responded with ${response.status}`);
        }

        const lead = await response.json();

        currentLead = lead;
        renderLead(lead);

    } catch (error) {

        console.error("Load lead error:", error);

        els.name.textContent = "Couldn't load this lead";
        els.editBtn.style.display = "none";
        els.deleteBtn.style.display = "none";

    }
}
