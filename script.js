
const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").innerText =
        "Your test ride request has been submitted!";

    form.reset();
});
function toggleMenu() {
    const navbar = document.getElementById("navbar");
    navbar.classList.toggle("active");
}