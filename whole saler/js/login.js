// JavaScript for handling login form submission
document.getElementById("login-form").addEventListener("submit", function(event) {
      event.preventDefault(); // Prevent the form from submitting normally

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      // Basic validation for username and password
      if (username === "" || password === "") {
        alert("Please fill in both fields.");
        return;
      }

      // Here, you can handle the authentication (e.g., check credentials)
      // For simplicity, let's assume valid credentials are "admin" and "password123"
      if (username === "admin" && password === "password123") {
        alert("Login successful!");
        window.location.href = "index.html"; // Redirect to index.html after successful login
      } else {
        alert("Invalid username or password.");
      }
    });