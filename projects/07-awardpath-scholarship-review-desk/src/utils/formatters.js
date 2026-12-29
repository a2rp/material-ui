// File: formatters.js
// Purpose: Format dates and Indian rupee values consistently across AwardPath screens.

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

export const formatCurrency = (amount) => currencyFormatter.format(amount);

export const formatDate = (date) => dateFormatter.format(new Date(`${date}T00:00:00`));

export const getAverageScore = (scores) => {
    const values = Object.values(scores || {}).filter((score) => score > 0);

    if (values.length === 0) {
        return 0;
    }

    return values.reduce((total, score) => total + score, 0) / values.length;
};
