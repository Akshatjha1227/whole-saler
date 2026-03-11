// When the Order page loads
document.addEventListener('DOMContentLoaded', () => {
  const orderList = document.getElementById('orderList');
  const orders = JSON.parse(localStorage.getItem('order')) || [];

  if (orders.length === 0) {
    orderList.innerHTML = '<li>No orders found.</li>';
    return;
  }

  orders.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item}
      <button onclick="removeOrder(${index})" class="btn danger" style="font-size: 12px; padding: 5px 10px;">Remove</button>
    `;
    orderList.appendChild(li);
  });
});

function removeOrder(index) {
  let orders = JSON.parse(localStorage.getItem('order')) || [];
  orders.splice(index, 1);
  localStorage.setItem('order', JSON.stringify(orders));
  location.reload();
}

function clearOrders() {
  if (confirm("Are you sure you want to clear all orders?")) {
    localStorage.removeItem('order');
    location.reload();
  }
}

function goBack() {
  window.history.back();
}
const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const orderItemsEl = document.getElementById("order-items");
    const orderTotalEl = document.getElementById("order-total");

    function renderOrder() {
      let total = 0;
      orderItemsEl.innerHTML = "";

      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        orderItemsEl.innerHTML += `
          <div class="border-bottom mb-2 pb-2">
            <strong>${item.name}</strong><br>
            ₹${item.price} × ${item.quantity} = ₹${itemTotal}
          </div>`;
      });

      orderTotalEl.innerText = total;
    }

    document.getElementById("order-form").addEventListener("submit", function(e) {
      e.preventDefault();

      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("address").value.trim();

      if (!name || !phone || !address) {
        alert("Please fill in all details.");
        return;
      }

      alert(`Thank you, ${name}! Your order has been placed.`);

      localStorage.removeItem("cart");
      window.location.href = "index.html"; // Redirect to homepage or product page
    });

    document.addEventListener("DOMContentLoaded", renderOrder);