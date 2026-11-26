// check s if user is logged in
const token = sessionStorage.getItem("leadflow_token");

if (!token) {
    window.location.href = "login.html";
}

// logout
function logout() {
    sessionStorage.removeItem("leadflow_token");
    sessionStorage.removeItem("leadflow_user");

    window.location.href = "login.html";
}