// File: TransactionDialog.jsx
// Purpose: Add or edit one income or expense transaction in a focused form.

import { useState } from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    TextField,
} from "@mui/material";
import { FiCheck, FiX } from "react-icons/fi";

const expenseCategories = [
    "Housing",
    "Groceries",
    "Transport",
    "Utilities",
    "Dining",
    "Health",
    "Subscriptions",
    "Personal",
];

const emptyTransaction = (month) => {
    const today = new Date().toISOString().slice(0, 10);
    const date = today.startsWith(month) ? today : month + "-01";

    return {
        description: "",
        date,
        category: "Groceries",
        type: "expense",
        amount: "",
    };
};

const TransactionDialog = ({ month, open, transaction, onClose, onSave }) => {
    // The parent remounts this small form when a different record is selected.
    const [form, setForm] = useState(() =>
        transaction
            ? { ...transaction, amount: String(transaction.amount) }
            : emptyTransaction(month),
    );

const updateField = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({
            ...current,
            [name]: value,
            ...(name === "type"
                ? { category: value === "income" ? "Income" : "Groceries" }
                : {}),
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSave({ ...form, amount: Number(form.amount) });
        onClose();
    };

    const isIncome = form.type === "income";

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            disableScrollLock
            transitionDuration={0}
            aria-labelledby="transaction-dialog-title"
        >
            <Box component="form" onSubmit={handleSubmit}>
                <DialogTitle id="transaction-dialog-title">
                    {transaction ? "Edit transaction" : "Add transaction"}
                </DialogTitle>
                <DialogContent className="dialog-form-grid">
                    <TextField
                        autoFocus
                        required
                        label="Description"
                        name="description"
                        value={form.description}
                        onChange={updateField}
                        fullWidth
                    />
                    <TextField
                        required
                        type="date"
                        label="Date"
                        name="date"
                        value={form.date}
                        onChange={updateField}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                    />
                    {/* Keep category and type menus from changing the page scrollbar. */}
                    <TextField
                        select
                        label="Type"
                        name="type"
                        value={form.type}
                        onChange={updateField}
                        fullWidth
                        slotProps={{
                            select: { MenuProps: { disableScrollLock: true } },
                        }}
                    >
                        <MenuItem value="expense">Expense</MenuItem>
                        <MenuItem value="income">Income</MenuItem>
                    </TextField>
                    <TextField
                        select
                        label="Category"
                        name="category"
                        value={form.category}
                        onChange={updateField}
                        fullWidth
                        slotProps={{
                            select: { MenuProps: { disableScrollLock: true } },
                        }}
                    >
                        {(isIncome ? ["Income"] : expenseCategories).map((category) => (
                            <MenuItem key={category} value={category}>{category}</MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        required
                        type="number"
                        label="Amount (₹)"
                        name="amount"
                        value={form.amount}
                        onChange={updateField}
                        inputProps={{ min: 1, step: 1 }}
                        fullWidth
                    />
                </DialogContent>
                <DialogActions className="dialog-actions">
                    <Button onClick={onClose} startIcon={<FiX aria-hidden="true" />}>Cancel</Button>
                    <Button type="submit" variant="contained" startIcon={<FiCheck aria-hidden="true" />}>
                        Save transaction
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
};

export default TransactionDialog;
