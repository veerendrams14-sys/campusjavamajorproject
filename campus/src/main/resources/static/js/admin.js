// 🔐 CHECK ADMIN ACCESS
const role = localStorage.getItem("role");

if (role !== "admin") {
    alert("Access Denied");
    window.location.href = "login.html";
}

// 📥 LOAD ALL BOOKINGS
function loadAll() {
    fetch("http://localhost:8080/api/bookings")
        .then(res => res.json())
        .then(data => {

            let rows = "";

            data.forEach(b => {
                rows += `
                <tr>
                    <td>${b.name}</td>
                    <td>${b.resource}</td>
                    <td>${b.date}</td>

                    <td>
                        <span class="status ${b.status.toLowerCase()}">
                            ${b.status}
                        </span>
                    </td>

                    <td class="action-buttons">
                        <button class="approve-btn" onclick="updateStatus(${b.id}, 'APPROVED')">
                            ✔ Approve
                        </button>

                        <button class="reject-btn" onclick="updateStatus(${b.id}, 'REJECTED')">
                            ✖ Reject
                        </button>

                        <button class="delete-btn" onclick="deleteBooking(${b.id})">
                            🗑 Delete
                        </button>
                    </td>
                </tr>`;
            });

            document.getElementById("allBookings").innerHTML = rows;
        })
        .catch(err => {
            console.error("Error loading bookings:", err);
        });
}

// ✅ UPDATE STATUS
function updateStatus(id, status) {
    fetch(`http://localhost:8080/api/bookings/${id}?status=${status}`, {
        method: "PUT"
    })
    .then(() => {
        loadAll();
    })
    .catch(err => console.error("Update error:", err));
}

// 🗑 DELETE BOOKING
function deleteBooking(id) {
    if (confirm("Are you sure you want to delete this booking?")) {
        fetch(`http://localhost:8080/api/bookings/${id}`, {
            method: "DELETE"
        })
        .then(() => {
            loadAll();
        })
        .catch(err => console.error("Delete error:", err));
    }
}

// 🔓 LOGOUT
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

// 🚀 INITIAL LOAD
loadAll();