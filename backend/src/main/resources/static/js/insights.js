
// ========================================
// FINANCIAL HEALTH ANALYSIS
// ========================================

function updateFinancialInsights() {

    // Step 1: Calculate total income
    const totalIncome = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

    // Step 2: Calculate total expenses
    const totalExpenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

    // Step 3: Calculate savings
    const savings = totalIncome - totalExpenses;

    // Step 4: Calculate savings rate
    let savingsRate = 0;

    if (totalIncome > 0) {
        savingsRate = (savings / totalIncome) * 100;
    }

    // Step 5: Calculate financial health score
    let healthScore = 0;

    if (totalIncome > 0) {

        // Savings performance: 40 points
        if (savingsRate >= 20) {
            healthScore += 40;
        } else if (savingsRate >= 10) {
            healthScore += 30;
        } else if (savingsRate > 0) {
            healthScore += 20;
        }

        // Expense control: 30 points
        if (totalExpenses < totalIncome) {
            healthScore += 30;
        }

        // Income and expense balance: 30 points
        if (totalExpenses <= totalIncome * 0.8) {
            healthScore += 30;
        } else if (totalExpenses <= totalIncome) {
            healthScore += 20;
        }
    }

    // Step 6: Display score
    const scoreElement = document.getElementById("health-score");
    const statusElement = document.getElementById("health-status");
    const savingsElement = document.getElementById("savings-rate");
    const tipElement = document.getElementById("financial-tip");

    if (!scoreElement || !statusElement ||
        !savingsElement || !tipElement) {
        return;
    }

    scoreElement.textContent = healthScore + " / 100";

    // Step 7: Display financial status
    if (totalIncome === 0) {
        statusElement.textContent = "Add income transactions to calculate your score.";
    } else if (healthScore >= 80) {
        statusElement.textContent = "Excellent Financial Health!";
    } else if (healthScore >= 50) {
        statusElement.textContent = "Good Financial Health!";
    } else {
        statusElement.textContent = "Needs Improvement!";
    }

    // Step 8: Display savings rate
    savingsElement.textContent = savingsRate.toFixed(1) + "%";

    // Step 9: Display financial tips
    if (totalIncome === 0) {
        tipElement.textContent = "Start by recording your income and expenses.";
    } else if (savings < 0) {
        tipElement.textContent = "Your expenses are higher than your income. Try reducing unnecessary spending.";
    } else if (savingsRate < 20) {
        tipElement.textContent = "Try to save at least 20% of your income.";
    } else {
        tipElement.textContent = "Great job! Keep maintaining your savings habits.";
    }
}



// ========================================
// PHASE 12: FINANCIAL HEALTH SCORE
// ========================================

function updatePhase12FinancialHealth() {

    // 1. Calculate total income
    const totalIncome = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => {
            return total + Number(transaction.amount);
        }, 0);

    // 2. Calculate total expenses
    const totalExpenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => {
            return total + Number(transaction.amount);
        }, 0);

    // 3. Calculate savings
    const savings = totalIncome - totalExpenses;

    // 4. Calculate savings percentage
    let savingsRate = 0;

    if (totalIncome > 0) {
        savingsRate = (savings / totalIncome) * 100;
    }

    // 5. Calculate health score
    let healthScore = 0;

    if (totalIncome > 0) {

        // Savings points: Maximum 40
        if (savingsRate >= 20) {
            healthScore += 40;
        } else if (savingsRate >= 10) {
            healthScore += 30;
        } else if (savingsRate > 0) {
            healthScore += 20;
        }

        // Expense control points: Maximum 30
        if (totalExpenses < totalIncome) {
            healthScore += 30;
        }

        // Spending balance points: Maximum 30
        if (totalExpenses <= totalIncome * 0.8) {
            healthScore += 30;
        } else if (totalExpenses <= totalIncome) {
            healthScore += 20;
        }
    }

    // 6. Get HTML elements
    const scoreElement =
        document.getElementById("phase12-health-score");

    const statusElement =
        document.getElementById("phase12-health-status");

    const savingsElement =
        document.getElementById("phase12-savings-rate");

    const tipElement =
        document.getElementById("phase12-financial-tip");

    // Stop if HTML elements are not available
    if (!scoreElement || !statusElement ||
        !savingsElement || !tipElement) {
        return;
    }

    // 7. Display health score
    scoreElement.textContent = healthScore + " / 100";

    // 8. Display health status
    if (totalIncome === 0) {
        statusElement.textContent =
            "Add income transactions to calculate your score.";
    } else if (healthScore >= 80) {
        statusElement.textContent = "Excellent Financial Health!";
    } else if (healthScore >= 50) {
        statusElement.textContent = "Good Financial Health!";
    } else {
        statusElement.textContent = "Needs Improvement!";
    }

    // 9. Display savings rate
    savingsElement.textContent =
        savingsRate.toFixed(1) + "%";

    // 10. Display financial tip
    if (totalIncome === 0) {
        tipElement.textContent =
            "Start by recording your income and expenses.";
    } else if (savings < 0) {
        tipElement.textContent =
            "Your expenses are higher than your income. Reduce unnecessary spending.";
    } else if (savingsRate < 20) {
        tipElement.textContent =
            "Try to save at least 20% of your income.";
    } else {
        tipElement.textContent =
            "Great job! Keep maintaining your savings habits.";
    }
}

