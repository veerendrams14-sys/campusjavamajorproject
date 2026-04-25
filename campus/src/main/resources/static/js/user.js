const username = localStorage.getItem("username");

if (!username) {
    alert("Please login first");
    window.location.href = "login.html";
}

function submitBooking() {

    console.log("Button clicked"); // DEBUG

    const resource = document.getElementById("resource").value;
    const date = document.getElementById("date").value;

    if (!resource || !date) {
        alert("Please fill all fields");
        return;
    }

    fetch("http://localhost:8080/api/bookings", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: username,
            resource: resource,
            date: date
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Saved:", data);
        alert("Booking Submitted Successfully ✅");

        // clear fields
        document.getElementById("resource").value = "";
        document.getElementById("date").value = "";

        loadMyBookings();
    })
    .catch(err => {
        console.error(err);
        alert("Error submitting booking ❌");
    });
}

function loadMyBookings() {
    fetch("http://localhost:8080/api/bookings/user/" + username)
        .then(res => res.json())
        .then(data => {

            let rows = "";

            data.forEach(b => {
                rows += `
                <tr>
                    <td>${b.resource}</td>
                    <td>${b.date}</td>
                    <td>${b.status}</td>
                </tr>`;
            });

            document.getElementById("myBookings").innerHTML = rows;
        });
}

function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

// Load data when page opens
loadMyBookings();