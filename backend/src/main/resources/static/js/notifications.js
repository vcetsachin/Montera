
// SMART BUDGET NOTIFICATIONS


const alertMessage = document.getElementById("budget-alert-message");
const enableNotificationBtn = document.getElementById("enable-notifications");

//Enable Browser Notifications
enableNotificationBtn.addEventListener("click", async function () {

    if (!("Notification" in window)) {
        alert("Your browser does not support notifications.");
        return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
        alert("Browser notifications enabled!");
        checkBudgetAlerts();
    } else {
        alert("Please allow notifications in your browser settings.");
    }
});

// Send Browser Notification
function sendBudgetNotification(title, message) {

    if ("Notification" in window &&
        Notification.permission === "granted") {

        new Notification(title, {
            body: message
        });
    }
}

// Check Budget Alerts
function checkBudgetAlerts() {

    if (!alertMessage) return;

    if (typeof monthlyBudget === "undefined" ||
        monthlyBudget <= 0) {

        alertMessage.textContent = "Please set your monthly budget first.";
        alertMessage.className = "";
        return;
    }

    const monthlyExpenses = getMonthlyExpenses();
    const percentage = (monthlyExpenses / monthlyBudget) * 100;

    const currentMonth = getCurrentMonth();

    const alertKey = "budgetNotification_" + currentMonth;

    let notificationStatus = JSON.parse(
        localStorage.getItem(alertKey) || "{}"
    );

    // Budget exceeded: 100% or more
    if (percentage >= 100) {

        alertMessage.textContent =
            "🚨 Budget exceeded! You have used " +
            percentage.toFixed(1) + "% of your budget.";

        alertMessage.className = "budget-alert-danger";

        if (!notificationStatus.overBudget) {

            sendBudgetNotification(
                "Budget Exceeded!",
                "You have crossed your monthly budget."
            );

            notificationStatus.overBudget = true;
        }
    }

    // Budget warning: 90% to below 100%
    else if (percentage >= 90) {

        alertMessage.textContent =
            "⚠️ Warning! You have used " +
            percentage.toFixed(1) + "% of your budget.";

        alertMessage.className = "budget-alert-warning";

        if (!notificationStatus.ninetyPercent) {

            sendBudgetNotification(
                "Budget Alert!",
                "You have used 90% of your monthly budget."
            );

            notificationStatus.ninetyPercent = true;
        }
    }

    // Budget warning: 50% to below 90%
    else if (percentage >= 50) {

        alertMessage.textContent =
            "⚠️ You have used " +
            percentage.toFixed(1) + "% of your monthly budget.";

        alertMessage.className = "budget-alert-warning";
    }

    // 7. Budget is under 50%
    else {

        alertMessage.textContent =
            "✅ Your spending is within your budget.";
            

        alertMessage.className = "budget-alert-success";
    }

    localStorage.setItem(
        alertKey,
        JSON.stringify(notificationStatus)
    );
}
