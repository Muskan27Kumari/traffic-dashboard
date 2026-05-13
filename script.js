document.addEventListener('DOMContentLoaded', () => {
    // Data parsed from the spreadsheet image
    const rawData = [
        { bike: 11, cycle: 10, truck: 16, car: 3, bus: 1, auto: 3, eauto: 2, rickshaw: 1 },
        { bike: 18, cycle: 6, truck: 13, car: 7, bus: 0, auto: 0, eauto: 2, rickshaw: 1 },
        { bike: 27, cycle: 12, truck: 14, car: 11, bus: 0, auto: 3, eauto: 2, rickshaw: 1 },
        { bike: 34, cycle: 27, truck: 23, car: 15, bus: 8, auto: 2, eauto: 1, rickshaw: 1 },
        { bike: 34, cycle: 21, truck: 11, car: 18, bus: 5, auto: 6, eauto: 2, rickshaw: 1 },
        { bike: 38, cycle: 29, truck: 14, car: 12, bus: 2, auto: 3, eauto: 0, rickshaw: 0 },
        { bike: 38, cycle: 17, truck: 17, car: 11, bus: 6, auto: 2, eauto: 5, rickshaw: 3 },
        { bike: 36, cycle: 17, truck: 16, car: 17, bus: 6, auto: 4, eauto: 3, rickshaw: 0 },
        { bike: 44, cycle: 19, truck: 13, car: 20, bus: 5, auto: 6, eauto: 4, rickshaw: 2 },
        { bike: 44, cycle: 19, truck: 13, car: 20, bus: 5, auto: 6, eauto: 4, rickshaw: 2 },
        { bike: 60, cycle: 20, truck: 30, car: 21, bus: 4, auto: 5, eauto: 1, rickshaw: 1 },
        { bike: 60, cycle: 20, truck: 30, car: 21, bus: 4, auto: 5, eauto: 1, rickshaw: 1 },
        { bike: 60, cycle: 11, truck: 14, car: 25, bus: 5, auto: 5, eauto: 8, rickshaw: 2 },
        { bike: 60, cycle: 11, truck: 14, car: 25, bus: 5, auto: 5, eauto: 8, rickshaw: 2 },
        { bike: 69, cycle: 63, truck: 31, car: 28, bus: 6, auto: 10, eauto: 2, rickshaw: 1 },
        { bike: 74, cycle: 18, truck: 24, car: 33, bus: 5, auto: 10, eauto: 6, rickshaw: 1 },
        { bike: 74, cycle: 18, truck: 24, car: 33, bus: 5, auto: 10, eauto: 6, rickshaw: 1 },
        { bike: 56, cycle: 12, truck: 14, car: 25, bus: 4, auto: 4, eauto: 0, rickshaw: 2 },
        { bike: 56, cycle: 12, truck: 14, car: 25, bus: 4, auto: 4, eauto: 0, rickshaw: 2 },
        { bike: 90, cycle: 23, truck: 22, car: 25, bus: 4, auto: 8, eauto: 6, rickshaw: 1 },
        { bike: 93, cycle: 21, truck: 27, car: 35, bus: 8, auto: 14, eauto: 8, rickshaw: 1 },
        { bike: 12, cycle: 26, truck: 30, car: 37, bus: 5, auto: 13, eauto: 7, rickshaw: 1 },
        { bike: 12, cycle: 39, truck: 46, car: 35, bus: 6, auto: 12, eauto: 5, rickshaw: 5 },
        { bike: 12, cycle: 19, truck: 22, car: 51, bus: 5, auto: 6, eauto: 5, rickshaw: 1 },
        { bike: 15, cycle: 19, truck: 35, car: 55, bus: 6, auto: 14, eauto: 19, rickshaw: 2 },
        { bike: 19, cycle: 26, truck: 40, car: 66, bus: 7, auto: 17, eauto: 14, rickshaw: 0 },
        { bike: 18, cycle: 18, truck: 38, car: 46, bus: 4, auto: 16, eauto: 5, rickshaw: 3 },
        { bike: 16, cycle: 21, truck: 41, car: 67, bus: 5, auto: 16, eauto: 8, rickshaw: 2 },
        { bike: 19, cycle: 12, truck: 38, car: 64, bus: 5, auto: 14, eauto: 5, rickshaw: 1 },
        { bike: 15, cycle: 8, truck: 15, car: 64, bus: 8, auto: 19, eauto: 11, rickshaw: 1 },
        { bike: 18, cycle: 10, truck: 30, car: 75, bus: 5, auto: 23, eauto: 7, rickshaw: 4 },
        { bike: 0, cycle: 0, truck: 0, car: 1, bus: 0, auto: 1, eauto: 1, rickshaw: 0 }
    ];

    const vehicleTypes = [
        { name: 'Bike', color: '#3b82f6', key: 'bike' },
        { name: 'Cycle', color: '#06b6d4', key: 'cycle' },
        { name: 'Truck', color: '#8b5cf6', key: 'truck' },
        { name: 'Car', color: '#f97316', key: 'car' },
        { name: 'Bus', color: '#ec4899', key: 'bus' },
        { name: 'Auto', color: '#14b8a6', key: 'auto' },
        { name: 'E-Auto', color: '#10b981', key: 'eauto' },
        { name: 'Rickshaw', color: '#f59e0b', key: 'rickshaw' }
    ];

    // Calculate totals
    vehicleTypes.forEach(v => {
        v.entry = rawData.reduce((acc, curr) => acc + curr[v.key], 0);
        v.exit = Math.floor(v.entry * 0.9); // Placeholder for exit
    });

    const chartColors = vehicleTypes.map(v => v.color);
    
    // 1. Share Pie Chart
    const shareCtx = document.getElementById('shareChart').getContext('2d');
    new Chart(shareCtx, {
        type: 'pie',
        data: {
            labels: vehicleTypes.map(v => v.name),
            datasets: [{
                data: vehicleTypes.map(v => v.entry),
                backgroundColor: chartColors,
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'left',
                    labels: { color: '#717681', font: { family: 'Outfit', size: 11 }, usePointStyle: true, padding: 15 }
                }
            }
        }
    });

    // 2. Entry vs Exit Bar Chart
    const compareCtx = document.getElementById('compareChart').getContext('2d');
    new Chart(compareCtx, {
        type: 'bar',
        data: {
            labels: vehicleTypes.map(v => v.name),
            datasets: [
                { label: 'Entry', data: vehicleTypes.map(v => v.entry), backgroundColor: '#3b82f6', borderRadius: 4 },
                { label: 'Exit', data: vehicleTypes.map(v => v.exit), backgroundColor: '#10b981', borderRadius: 4 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true, position: 'top', align: 'start', labels: { color: '#717681', font: { family: 'Outfit', size: 10 }, usePointStyle: true } }
            },
            scales: {
                x: { grid: { display: false }, ticks: { color: '#717681', font: { family: 'Outfit', size: 10 } } },
                y: { grid: { color: '#1e2530' }, ticks: { color: '#717681', font: { family: 'Outfit', size: 10 } } }
            }
        }
    });

    // 3. Trend Line Chart
    const trendCtx = document.getElementById('trendChart').getContext('2d');
    
    // Generate dummy time intervals (15 mins apart)
    const startTime = new Date();
    startTime.setHours(8, 0, 0);
    const timeLabels = rawData.map((_, i) => {
        const time = new Date(startTime.getTime() + i * 15 * 60000);
        return time.getHours().toString().padStart(2, '0') + ':' + time.getMinutes().toString().padStart(2, '0');
    });
    
    new Chart(trendCtx, {
        type: 'line',
        data: {
            labels: timeLabels,
            datasets: vehicleTypes.map(v => ({
                label: v.name,
                data: rawData.map(d => d[v.key]),
                borderColor: v.color,
                backgroundColor: `${v.color}11`, // Subtle fill
                fill: v.name === 'Bike' || v.name === 'Car', // Fill only main categories to avoid clutter
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 0, // Remove points for cleaner look with many lines
                hoverRadius: 5
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index',
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    align: 'start',
                    labels: { color: '#717681', font: { family: 'Outfit', size: 10 }, usePointStyle: true, padding: 20 }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    padding: 12,
                    cornerRadius: 8,
                    bodyFont: { family: 'Outfit' },
                    titleFont: { family: 'Outfit' }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#717681', font: { family: 'Outfit', size: 8 }, maxRotation: 0 }
                },
                y: {
                    grid: { color: '#1e2530' },
                    ticks: { color: '#717681', font: { family: 'Outfit', size: 10 } }
                }
            }
        }
    });

    // 4. Summary Grid
    const summaryGrid = document.getElementById('summary-grid');
    vehicleTypes.forEach(v => {
        const card = document.createElement('div');
        card.className = 'summary-card';
        card.innerHTML = `
            <div class="type" style="color: ${v.color}">${v.name}</div>
            <div class="entry">${v.entry.toLocaleString()}</div>
            <div class="exit" style="color: #10b981">${v.exit.toLocaleString()}</div>
        `;
        summaryGrid.appendChild(card);
    });

    // 5. Update Header Stats
    const totalEntries = vehicleTypes.reduce((a, b) => a + b.entry, 0);
    const totalExits = vehicleTypes.reduce((a, b) => a + b.exit, 0);
    document.getElementById('total-entries').textContent = totalEntries.toLocaleString();
    document.getElementById('total-exits').textContent = totalExits.toLocaleString();
    const dominant = [...vehicleTypes].sort((a, b) => b.entry - a.entry)[0];
    document.getElementById('dominant-type').textContent = dominant.name;
    document.getElementById('peak-slot').textContent = Math.max(...rawData.map(d => d.bike));
});
