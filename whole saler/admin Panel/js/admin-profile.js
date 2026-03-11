// Profile Data (Simulated or fetched from localStorage, database, or API)
const profileData = {
  companyImage: "https://via.placeholder.com/80x80.png?text=City",
  companyName: "City Hospital Pharmacy",
  licenseNumber: "PHARMA123456",
  ownerName: "Dr. Rajesh Mehra"
};

// Function to populate profile fields
function loadProfile() {
  document.getElementById("companyImage").src = profileData.companyImage;
  document.getElementById("companyName").textContent = profileData.companyName;
  document.getElementById("licenseNumber").textContent = profileData.licenseNumber;
  document.getElementById("ownerName").textContent = profileData.ownerName;
}

// Logout function
function logout() {
  // Optional: Clear session/local storage if implemented
  // sessionStorage.clear();
  // localStorage.clear();

  // Redirect to login page
  window.location.href = "login.html";
}

// Initialize profile on page load
window.onload = loadProfile;
