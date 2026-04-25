function loginUser() {
    const name = document.getElementById("name").value.trim();

    if (!name) {
        alert("Enter your name");
        return;
    }

    // Clear old session
    localStorage.clear();

    localStorage.setItem("username", name);
    localStorage.setItem("role", "user");

    window.location.href = "user.html";
}

function loginAdmin() {
    const name = document.getElementById("name").value.trim();

    if (!name) {
        alert("Enter your name");
        return;
    }

    // Clear old session
    localStorage.clear();

    localStorage.setItem("username", name);
    localStorage.setItem("role", "admin");

    window.location.href = "admin.html";
}