// File: financeHelpers.js
// Purpose: Keep currency, date, and monthly summary calculations reusable.

// Keep every amount in the demo consistently formatted as Indian rupees.
export const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount);

// Add a midday time before formatting so the displayed day stays stable.
export const formatDate = (date) =>
    new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(new Date(`${date}T12:00:00`));

export const formatMonth = (month) => {
    const [year, monthNumber] = month.split("-");
    return new Intl.DateTimeFormat("en-IN", {
        month: "long",
        year: "numeric",
    }).format(new Date(Number(year), Number(monthNumber) - 1, 1));
};

export const getMonthTransactions = (transactions, month) =>
    transactions.filter((transaction) => transaction.date.startsWith(month));

// Calculate the totals used by both the overview and budget pages.
export const getMonthlySummary = (transactions, budgets, month) => {
    const monthTransactions = getMonthTransactions(transactions, month);
    const income = monthTransactions
        .filter((transaction) => transaction.type === "income")
        .reduce((total, transaction) => total + Number(transaction.amount), 0);
    const spending = monthTransactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((total, transaction) => total + Number(transaction.amount), 0);
    const budgetTotal = budgets.reduce(
        (total, budget) => total + Number(budget.monthlyLimit),
        0,
    );

    return {
        income,
        spending,
        budgetTotal,
        available: income - spending,
        savingsRate:
            income > 0 ? Math.max(0, ((income - spending) / income) * 100) : 0,
        monthTransactions,
    };
};

export const getCategorySpending = (transactions, month) => {
    const totals = getMonthTransactions(transactions, month)
        .filter((transaction) => transaction.type === "expense")
        .reduce((result, transaction) => {
            result[transaction.category] =
                (result[transaction.category] || 0) + Number(transaction.amount);
            return result;
        }, {});

    return totals;
};
