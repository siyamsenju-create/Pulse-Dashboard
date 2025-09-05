// Line Chart (Revenue Growth)
const ctx1 = document.getElementById('lineChart').getContext('2d');
new Chart(ctx1, {
  type: 'line',
  data: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"],
    datasets: [{
      label: 'Revenue ($)',
      data: [5000, 7000, 8000, 12000, 15000, 20000, 25000, 30000],
      borderColor: '#60a5fa',
      backgroundColor: 'rgba(96,165,250,0.2)',
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { labels: { color: '#e4e6f1' } } },
    scales: {
      x: { ticks: { color: '#a1a5b8' }, grid: { color: '#2e3144' } },
      y: { ticks: { color: '#a1a5b8' }, grid: { color: '#2e3144' } }
    }
  }
});

// Doughnut Chart (User Distribution)
const ctx2 = document.getElementById('doughnutChart').getContext('2d');
new Chart(ctx2, {
  type: 'doughnut',
  data: {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [{
      data: [55, 35, 10],
      backgroundColor: ['#4ade80', '#60a5fa', '#f472b6'],
      borderColor: '#1a1c29'
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { labels: { color: '#e4e6f1' } } }
  }
});
