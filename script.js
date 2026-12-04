
// Booking enquiry functionality for The Coral House.
// AI assistance documented in AI-USAGE.md.

const bookingModal = document.getElementById("bookingModal");
const bookingForm = document.getElementById("bookingForm");
const roomType = document.getElementById("roomType");
const arrival = document.getElementById("arrival");
const departure = document.getElementById("departure");
const bookingMessage = document.getElementById("bookingMessage");

// Format dates using the visitor's local time.
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Prevent guests from selecting past dates.
arrival.min = formatDate(new Date());

function updateDepartureDate() {
    if (!arrival.value) {
        departure.min = arrival.min;
        return;
    }

    const nextDay = new Date(arrival.value + "T12:00:00");
    nextDay.setDate(nextDay.getDate() + 1);

    departure.min = formatDate(nextDay);

    if (departure.value && departure.value <= arrival.value) {
        departure.value = "";
    }
}

arrival.addEventListener("change", updateDepartureDate);
updateDepartureDate();

// Automatically select a room when its enquiry button is clicked.
bookingModal.addEventListener("show.bs.modal", function (event) {
    const button = event.relatedTarget;
    const selectedRoom = button?.getAttribute("data-room");

    bookingForm.reset();
    bookingForm.classList.remove("was-validated");
    bookingMessage.classList.add("d-none");

    departure.setCustomValidity("");
    updateDepartureDate();

    if (selectedRoom) {
        roomType.value = selectedRoom;
    }
});

// Validate the demonstration booking enquiry.
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    departure.setCustomValidity("");

    if (arrival.value && departure.value <= arrival.value) {
        departure.setCustomValidity(
            "Check-out must be after check-in."
        );
    }

    bookingForm.classList.add("was-validated");

    if (!bookingForm.checkValidity()) {
        bookingMessage.classList.add("d-none");
        return;
    }

    const guestName = document.getElementById("guestName").value.trim();

    bookingMessage.textContent =
        `Thank you, ${guestName}! Your enquiry for ${roomType.value} ` +
        `from ${arrival.value} to ${departure.value} is ready to preview. ` +
        `This is a demonstration and no reservation has been sent.`;

    bookingMessage.classList.remove("d-none");
});

departure.addEventListener("change", function () {
    departure.setCustomValidity("");
});

// Close the mobile navigation after selecting a section.
document.querySelectorAll("#mainNav .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        const navigation = document.getElementById("mainNav");

        if (navigation.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navigation).hide();
        }
    });
});
