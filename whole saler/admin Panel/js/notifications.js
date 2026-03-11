const notifications = [
  {
    title: "New Order Received",
    message: "Order #10234 has been placed successfully.",
    time: "Just now"
  },
  {
    title: "Stock Alert",
    message: "Paracetamol 500mg is low on stock.",
    time: "10 minutes ago"
  },
  {
    title: "Customer Feedback",
    message: "You received a new 5-star rating from user123.",
    time: "2 hours ago"
  },
  {
    title: "Medicine Expiry",
    message: "10 items of Cetirizine will expire this month.",
    time: "Yesterday"
  }
];

function renderNotifications() {
  const container = document.getElementById("notificationsList");
  notifications.forEach(note => {
    const div = document.createElement("div");
    div.className = "notification";
    div.innerHTML = `
      <div class="title">${note.title}</div>
      <div class="message">${note.message}</div>
      <div class="time">${note.time}</div>
    `;
    container.appendChild(div);
  });
}

function logout() {
  window.location.href = "login.html";
}

window.onload = renderNotifications;
