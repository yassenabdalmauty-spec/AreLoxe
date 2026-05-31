const ctx = document.getElementById('Dashboard').getContext('2d');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Bookings',
                data: [120, 180, 150, 220, 200, 260],
                borderColor: '#2f6bff',
                backgroundColor: 'rgba(47, 107, 255, 0.2)',
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#2f6bff'
            },
            {
                label: 'Cancellations',
                data: [30, 50, 40, 70, 60, 90],
                borderColor: '#9bb7ff',
                backgroundColor: 'rgba(155, 183, 255, 0.2)',
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#9bb7ff'
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: '#eee'
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});
