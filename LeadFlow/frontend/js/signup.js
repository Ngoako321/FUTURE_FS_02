document.getElementById("signupForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords don't match.");
        return;
    }

    const account = {
        first_name: document.getElementById("firstName").value.trim(),
        last_name: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim(),
        password
    };

    try {

        const response = await fetch(`${API_BASE}/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(account)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not create account.");
        }

        alert("Account created successfully! Please log in.");

        window.location.href = "login.html";

    } catch (error) {
        console.error("Signup error:", error);
        alert(error.message || "Could not create account. Please try again.");
    }
});
 