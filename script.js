/* // Select form
const form = document.getElementById("myForm");

// Add submit event listener
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page reload

    // Get input values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    // Simple validation
    if (name === "" || email === "") {
        document.getElementById("message").textContent = "Please fill all fields!";
        return;
    }

    // Success message
    document.getElementById("message").textContent =
        `Form submitted successfully! Name: ${name}, Email: ${email}`;

    // Optional: reset form
    form.reset();
}) */