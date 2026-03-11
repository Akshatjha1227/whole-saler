// Sample data for charts

// Monthly Sales Revenue (Jan to Dec)
const salesData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [{
    label: 'Sales Revenue (₹)',
    data: [120000, 135000, 110000, 140000, 145000, 160000, 150000, 155000, 165000, 170000, 175000, 180000],
    borderColor: '#2980b9',
    backgroundColor: 'rgba(41, 128, 185, 0.3)',
    fill: true,
    tension: 0.4
  }]
};

// Orders Status Pie Chart
const ordersData = {
  labels: ['Pending', 'Processing', 'Delivered', 'Cancelled'],
  datasets: [{
    label: 'Orders Status',
    data: [25, 30, 120, 10],
    backgroundColor: ['#f39c12', '#2980b9', '#27ae60', '#c0392b'],
    hoverOffset: 20
  }]
};

// Top Selling Medicines Bar Chart
const topMedicinesData = {
  labels: ["Paracetamol", "Ibuprofen", "Amoxicillin", "Vitamin C", "Cough Syrup"],
  datasets: [{
    label: 'Units Sold',
    data: [250, 190, 150, 130, 120],
    backgroundColor: '#3498db'
  }]
};

// Create charts
window.onload = () => {
  const salesCtx = document.getElementById('salesChart').getContext('2d');
  const ordersCtx = document.getElementById('ordersChart').getContext('2d');
  const medicinesCtx = document.getElementById('medicinesChart').getContext('2d');

  new Chart(salesCtx, {
    type: 'line',
    data: salesData,
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Monthly Sales Revenue' }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  new Chart(ordersCtx, {
    type: 'doughnut',
    data: ordersData,
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'right' },
        title: { display: true, text: 'Orders Status Distribution' }
      }
    }
  });

  new Chart(medicinesCtx, {
    type: 'bar',
    data: topMedicinesData,
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: true, text: 'Top Selling Medicines' }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  // Logout button logic
  document.getElementById('logout').addEventListener('click', () => {
    localStorage.removeItem('isAuthenticated');
    window.location.href = 'login.html';
  });
};
