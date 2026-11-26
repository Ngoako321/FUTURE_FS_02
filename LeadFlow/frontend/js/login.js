document.getElementById("loginForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const credentials = {
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
    };

    try {

        const response = await fetch(`${API_BASE}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(credentials)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Invalid email or password");
        }

        if (!data.token) {
            throw new Error("Login successful, but no authentication token was returned.");
        }

        sessionStorage.setItem("leadflow_token", data.token);

        window.location.href = "dashboard.html";

    } catch (error) {
        console.error("Login error:", error);
        alert(error.message || "Could not log in. Please try again.");
    }
});