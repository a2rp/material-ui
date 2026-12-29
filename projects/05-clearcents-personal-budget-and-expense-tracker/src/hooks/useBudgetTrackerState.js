// File: useBudgetTrackerState.js
// Purpose: Own the demo's transaction, budget, month, and feedback state.

import { useState } from "react";

import { availableMonths, initialBudgets, initialTransactions } from "../data/budgetSeed.js";

const useBudgetTrackerState = () => {
    // useState keeps this demo's changes in memory until the browser refreshes.
    const [transactions, setTransactions] = useState(initialTransactions);
    const [budgets, setBudgets] = useState(initialBudgets);
    const [month, setMonth] = useState(availableMonths[0]);
    const [notice, setNotice] = useState("");

    // Add a new row or replace the matching row after an edit.
    const saveTransaction = (transaction) => {
        if (transaction.id) {
            setTransactions((current) =>
                current.map((item) => (item.id === transaction.id ? transaction : item)),
            );
            setNotice("Transaction updated.");
            return;
        }

        setTransactions((current) => [
            { ...transaction, id: `TX-${Date.now()}` },
            ...current,
        ]);
        setNotice("Transaction added.");
    };

    const removeTransaction = (transactionId) => {
        // Replace the list with all entries except the one the user confirmed.
        setTransactions((current) => current.filter((item) => item.id !== transactionId));
        setNotice("Transaction removed.");
    };

    const saveBudget = (category, monthlyLimit) => {
        // Keep budget edits in the same owner as the transaction list.
        setBudgets((current) =>
            current.map((budget) =>
                budget.category === category
                    ? { ...budget, monthlyLimit: Number(monthlyLimit) }
                    : budget,
            ),
        );
        setNotice(`${category} budget updated.`);
    };

    return {
        transactions,
        budgets,
        month,
        setMonth,
        notice,
        closeNotice: () => setNotice(""),
        saveTransaction,
        removeTransaction,
        saveBudget,
    };
};

export default useBudgetTrackerState;
