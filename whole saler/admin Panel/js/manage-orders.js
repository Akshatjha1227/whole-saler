// Load orders from localStorage or default sample data
let orders = JSON.parse(localStorage.getItem('orders')) || [
  {
    id: 1001,
    customer: "John Doe",
    medicine: "Paracetamol",
    quantity: 2,
    total: 120,
    date: "2025-05-15",
    status: "Pending"
  },
  {
    id: 1002,
    customer: "Jane Smith",
    medicine: "Ibuprofen",
    quantity: 1,
    total: 30,
    date: "2025-05-14",
    status: "Delivered"
  }
];

const ordersTableBody = document.getElementById("orderTableBody");

function renderOrders() {
  ordersTableBody.innerHTML = "";

  orders.forEach((order, index) => {
    const statusClass = {
      Pending: "pending",
      Shipped: "shipped",
      Delivered: "delivered"
    }[order.status] || "pending";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.medicine}</td>
      <td>${order.quantity}</td>
      <td>₹${order.total}</td>
      <td>${order.date}</td>
      <td><span class="status ${statusClass}">${order.status}</span></td>
      <td>
        <button class="btn-update" onclick="updateStatus(${index})">Next Status</button>
        <button class="action-btn" onclick="deleteOrder(${index})" style="margin-left: 10px;">Delete</button>
      </td>
    `;
    ordersTableBody.appendChild(tr);
  });

  localStorage.setItem('orders', JSON.stringify(orders));
}

function updateStatus(index) {
  const statusOrder = ["Pending", "Shipped", "Delivered"];
  let currentStatus = orders[index].status;
  let nextIndex = (statusOrder.indexOf(currentStatus) + 1) % statusOrder.length;
  orders[index].status = statusOrder[nextIndex];
  renderOrders();
}

function deleteOrder(index) {
  if (confirm("Are you sure you want to delete this order?")) {
    orders.splice(index, 1);
    renderOrders();
  }
}

// Logout button logic (if exists)
const logoutBtn = document.getElementById('logout');
if(logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('isAuthenticated');
    window.location.href = 'login.html';
  });
}

// Initial render
renderOrders();
  

