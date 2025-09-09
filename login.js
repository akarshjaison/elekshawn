function login() {
    const username = (document.getElementById("username").value || "").trim();
    const role = document.getElementById("role").value;
    const adminPassword = document.getElementById("adminPassword").value;

    if (!username) {
        alert("Please enter your username");
        return;
    }

    // For admin, optionally check password (can skip if you want)
    // const ADMIN_CREDENTIALS = [{ username: "admin", password: "Admin@123" }];
    // ... check if needed

    // Save session (optional, can skip entirely if you want)
    localStorage.setItem("loggedInUser", username);
    localStorage.setItem("loggedInRole", role);

    if (role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "voter.html";
    }
}

// Optional: show/hide password field for admin
(function attachRoleToggle() {
    const roleEl = document.getElementById("role");
    const pwdEl = document.getElementById("adminPassword");
    roleEl.addEventListener("change", () => {
        if (roleEl.value === "admin") {
            pwdEl.style.display = "block";
        } else {
            pwdEl.style.display = "none";
            pwdEl.value = "";
        }
    });
})();
