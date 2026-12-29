// File: inventoryHelpers.js
// Purpose: Share stock status, currency, and summary calculations across pages.

export const getStockStatus = (item) => {
    if (item.quantity === 0) {
        return { key: "out", label: "Out of stock" };
    }

    if (item.quantity <= item.reorderPoint) {
        return { key: "low", label: "Low stock" };
    }

    return { key: "in-stock", label: "In stock" };
};

export const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount);

export const getInventorySummary = (items) => {
    const summary = items.reduce(
        (totals, item) => {
            const status = getStockStatus(item).key;

            totals.units += item.quantity;
            totals.stockValue += item.quantity * item.unitCost;
            totals.lowStock += status === "low" ? 1 : 0;
            totals.outOfStock += status === "out" ? 1 : 0;

            return totals;
        },
        { units: 0, stockValue: 0, lowStock: 0, outOfStock: 0 },
    );

    return { ...summary, itemCount: items.length };
};
