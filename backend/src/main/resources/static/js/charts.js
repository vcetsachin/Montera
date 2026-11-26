
let categoryChart = null;
let monthlyChart = null;

// Category-wise expense chart
function updateCategoryChart() {

    const categoryTotals = {};

    transactions.forEach(function(transaction) {

        if (transaction.type === "expense") {

            if (!categoryTotals[transaction.category]) {
                categoryTotals[transaction.category] = 0;
            }
            categoryTotals[transaction.category] += transaction.amount;
        }
    });

    const categories = Object.keys(categoryTotals);
    const amounts = Object.values(categoryTotals);

    const ctx = document.getElementById("category-chart");

    if (categoryChart) {
        categoryChart.destroy();
    }

    categoryChart = new Chart(ctx, {
        type: "doughnut",

        data: {
            labels: categories,

            datasets: [{
                label: "Expenses",
                data: amounts,
                borderWidth: 2
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    position: "bottom"
                },

                title: {
                    display: true,
                    text: "Category-wise Expenses"
                }
            }
        }
    });
}


// Monthly income vs expense chart
function updateMonthlyChart() {

    const monthlyData = {};

    transactions.forEach(function(transaction) {

        const month = transaction.date.substring(0, 7);

        if (!monthlyData[month]) {
            monthlyData[month] = {
                income: 0,
                expense: 0
            };
        }

        if (transaction.type === "income") {
            monthlyData[month].income += transaction.amount;
        } else {
            monthlyData[month].expense += transaction.amount;
        }
    });

    const months = Object.keys(monthlyData).sort();

    const incomeData = months.map(function(month) {
        return monthlyData[month].income;
    });

    const expenseData = months.map(function(month) {
        return monthlyData[month].expense;
    });

    const ctx = document.getElementById("monthly-chart");

    if (monthlyChart) {
        monthlyChart.destroy();
    }

    monthlyChart = new Chart(ctx, {
        type: "bar",

        data: {
            labels: months,

            datasets: [
                {
                    label: "Income",
                    data: incomeData
                },
                {
                    label: "Expenses",
                    data: expenseData
                }
            ]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    position: "top"
                },

                title: {
                    display: true,
                    text: "Monthly Income vs Expenses"
                }
            },

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}


// 3. Update all charts
function updateCharts() {
    updateCategoryChart();
    updateMonthlyChart();
}
