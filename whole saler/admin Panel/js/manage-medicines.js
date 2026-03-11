// Load medicines from localStorage or initialize default data
let medicines = JSON.parse(localStorage.getItem('medicines')) || [
  {
    name: "Paracetamol",
    price: 25,
    stock: 100,
    description: "Pain reliever and fever reducer",
    manufacturer: "ABC Pharma",
    expiry: "2025-12-31"
  },
  {
    name: "Ibuprofen",
    price: 30,
    stock: 50,
    description: "Anti-inflammatory medicine",
    manufacturer: "XYZ Labs",
    expiry: "2026-06-30"
  }
];

const medicinesTableBody = document.querySelector("#medicinesTable tbody");
const medicineForm = document.getElementById("medicineForm");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEdit");

function renderMedicines() {
  medicinesTableBody.innerHTML = "";
  medicines.forEach((med, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${med.name}</td>
      <td>${med.price}</td>
      <td>${med.stock}</td>
      <td>${med.description}</td>
      <td>${med.manufacturer}</td>
      <td>${med.expiry}</td>
      <td>
        <button class="action-btn edit" onclick="editMedicine(${index})">Edit</button>
        <button class="action-btn" onclick="deleteMedicine(${index})">Delete</button>
      </td>
    `;
    medicinesTableBody.appendChild(tr);
  });
  localStorage.setItem('medicines', JSON.stringify(medicines));
}

medicineForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const index = document.getElementById("medicineIndex").value;
  const name = document.getElementById("medicineName").value.trim();
  const price = parseFloat(document.getElementById("medicinePrice").value);
  const stock = parseInt(document.getElementById("medicineStock").value);
  const description = document.getElementById("medicineDescription").value.trim();
  const manufacturer = document.getElementById("medicineManufacturer").value.trim();
  const expiry = document.getElementById("medicineExpiry").value;

  if (!name || price < 0 || stock < 0 || !description || !manufacturer || !expiry) {
    alert("Please fill in all fields correctly.");
    return;
  }

  if (index === "") {
    // Add new
    medicines.push({ name, price, stock, description, manufacturer, expiry });
  } else {
    // Update existing
    medicines[index] = { name, price, stock, description, manufacturer, expiry };
  }
  
  renderMedicines();
  medicineForm.reset();
  resetForm();
});

function editMedicine(index) {
  const med = medicines[index];
  document.getElementById("medicineIndex").value = index;
  document.getElementById("medicineName").value = med.name;
  document.getElementById("medicinePrice").value = med.price;
  document.getElementById("medicineStock").value = med.stock;
  document.getElementById("medicineDescription").value = med.description;
  document.getElementById("medicineManufacturer").value = med.manufacturer;
  document.getElementById("medicineExpiry").value = med.expiry;

  formTitle.textContent = "Edit Medicine";
  submitBtn.textContent = "Update Medicine";
  cancelEditBtn.style.display = "inline-block";
}

cancelEditBtn.addEventListener("click", () => {
  medicineForm.reset();
  resetForm();
});

function deleteMedicine(index) {
  if (confirm("Are you sure you want to delete this medicine?")) {
    medicines.splice(index, 1);
    renderMedicines();
  }
}

function resetForm() {
  document.getElementById("medicineIndex").value = "";
  formTitle.textContent = "Add New Medicine";
  submitBtn.textContent = "Add Medicine";
  cancelEditBtn.style.display = "none";
}

// Logout button logic
document.getElementById('logout').addEventListener('click', () => {
  localStorage.removeItem('isAuthenticated');
  window.location.href = 'login.html';
});

// Initial render
renderMedicines();
