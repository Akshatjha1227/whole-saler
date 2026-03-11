// Sample customer data, load from localStorage or default
let customers = JSON.parse(localStorage.getItem('customers')) || [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    address: "123 Main St, City A"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "9123456780",
    address: "456 Park Ave, City B"
  }
];

const customersTableBody = document.querySelector("#customersTable tbody");

function renderCustomers() {
  customersTableBody.innerHTML = "";
  customers.forEach((customer, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${customer.id}</td>
      <td>${customer.name}</td>
      <td>${customer.email}</td>
      <td>${customer.phone}</td>
      <td>${customer.address}</td>
      <td>
        <button class="action-btn" onclick="deleteCustomer(${index})">Delete</button>
      </td>
    `;
    customersTableBody.appendChild(tr);
  });
  localStorage.setItem('customers', JSON.stringify(customers));
}

function deleteCustomer(index) {
  if (confirm("Are you sure you want to delete this customer?")) {
    customers.splice(index, 1);
    renderCustomers();
  }
}

// Logout button logic
document.getElementById('logout').addEventListener('click', () => {
  localStorage.removeItem('isAuthenticated');
  window.location.href = 'login.html';
});

renderCustomers();
