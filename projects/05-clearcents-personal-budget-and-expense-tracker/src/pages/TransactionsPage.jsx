// File: TransactionsPage.jsx
// Purpose: Search, filter, add, edit, and remove the selected month's transactions.

import { useState } from "react";
import {
    Box,
    Button,
    Chip,
    IconButton,
    InputAdornment,
    MenuItem,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import { FiEdit2, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";

import ConfirmDeleteDialog from "../components/app/ConfirmDeleteDialog.jsx";
import TransactionDialog from "../components/app/TransactionDialog.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import {
    formatCurrency,
    formatDate,
    formatMonth,
    getMonthTransactions,
} from "../utils/financeHelpers.js";

const TransactionsPage = ({ budgetState }) => {
    const { transactions, month, saveTransaction, removeTransaction } = budgetState;
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const monthTransactions = getMonthTransactions(transactions, month);
    const categories = [
        ...new Set(monthTransactions.map((transaction) => transaction.category)),
    ].sort();

    // Apply the three visible filters to the selected month's in-memory entries.
    const query = search.trim().toLowerCase();
    const visibleTransactions = monthTransactions.filter((transaction) => {
        const searchableText = (
            transaction.description +
            " " +
            transaction.category
        ).toLowerCase();
        const matchesSearch = searchableText.includes(query);
        const matchesType =
            typeFilter === "all" || transaction.type === typeFilter;
        const matchesCategory =
            categoryFilter === "all" ||
            transaction.category === categoryFilter;

        return matchesSearch && matchesType && matchesCategory;
    });

    const openAddDialog = () => {
        setEditingTransaction(null);
        setDialogOpen(true);
    };

    const openEditDialog = (transaction) => {
        setEditingTransaction(transaction);
        setDialogOpen(true);
    };

    const closeTransactionDialog = () => {
        setDialogOpen(false);
        setEditingTransaction(null);
    };

    const confirmDelete = () => {
        if (deleteTarget) removeTransaction(deleteTarget.id);
        setDeleteTarget(null);
    };

    return (
        <>
            <PageIntro
                eyebrow="TRANSACTION LIST"
                title="Transactions"
                description={
                    "Review and organize the money in and out for " +
                    formatMonth(month) +
                    "."
                }
                icon={FiSearch}
                action={
                    <Button
                        variant="contained"
                        onClick={openAddDialog}
                        startIcon={<FiPlus aria-hidden="true" />}
                    >
                        Add transaction
                    </Button>
                }
            />

            <Paper className="content-panel transaction-panel" elevation={0}>
                <Box className="filter-row">
                    {/* Keep open filter menus from shifting the page layout. */}
                    <TextField
                        className="transaction-search"
                        type="search"
                        label="Search transactions"
                        placeholder="Try a name or category"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FiSearch aria-hidden="true" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <TextField
                        select
                        label="Type"
                        value={typeFilter}
                        onChange={(event) => setTypeFilter(event.target.value)}
                        slotProps={{
                            select: { MenuProps: { disableScrollLock: true } },
                        }}
                    >
                        <MenuItem value="all">All types</MenuItem>
                        <MenuItem value="income">Income</MenuItem>
                        <MenuItem value="expense">Expense</MenuItem>
                    </TextField>
                    <TextField
                        select
                        label="Category"
                        value={categoryFilter}
                        onChange={(event) => setCategoryFilter(event.target.value)}
                        slotProps={{
                            select: { MenuProps: { disableScrollLock: true } },
                        }}
                    >
                        <MenuItem value="all">All categories</MenuItem>
                        {categories.map((category) => (
                            <MenuItem value={category} key={category}>
                                {category}
                            </MenuItem>
                        ))}
                    </TextField>
                </Box>

                <Box className="table-summary">
                    <Typography>
                        {visibleTransactions.length}{" "}
                        {visibleTransactions.length === 1
                            ? "transaction"
                            : "transactions"}{" "}
                        shown
                    </Typography>
                    <Typography>{formatMonth(month)}</Typography>
                </Box>

                <Box className="table-wrapper">
                    <Table aria-label={formatMonth(month) + " transactions"}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Date</TableCell>
                                <TableCell>Description</TableCell>
                                <TableCell>Category</TableCell>
                                <TableCell>Type</TableCell>
                                <TableCell align="right">Amount</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {visibleTransactions.map((transaction) => (
                                <TableRow key={transaction.id}>
                                    <TableCell>
                                        {formatDate(transaction.date)}
                                    </TableCell>
                                    <TableCell className="transaction-description">
                                        {transaction.description}
                                    </TableCell>
                                    <TableCell>{transaction.category}</TableCell>
                                    <TableCell>
                                        <Chip
                                            className={
                                                "type-chip type-chip--" +
                                                transaction.type
                                            }
                                            size="small"
                                            label={
                                                transaction.type === "income"
                                                    ? "Income"
                                                    : "Expense"
                                            }
                                        />
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        className={
                                            "amount-cell amount-cell--" +
                                            transaction.type
                                        }
                                    >
                                        {transaction.type === "income" ? "+" : "−"}
                                        {formatCurrency(transaction.amount)}
                                    </TableCell>
                                    <TableCell align="right">
                                        <Box className="table-actions">
                                            <IconButton
                                                className="action-icon"
                                                aria-label={
                                                    "Edit " +
                                                    transaction.description
                                                }
                                                data-title="Edit transaction"
                                                onClick={() =>
                                                    openEditDialog(transaction)
                                                }
                                            >
                                                <FiEdit2 aria-hidden="true" />
                                            </IconButton>
                                            <IconButton
                                                className="action-icon action-icon--danger"
                                                aria-label={
                                                    "Remove " +
                                                    transaction.description
                                                }
                                                data-title="Remove transaction"
                                                onClick={() =>
                                                    setDeleteTarget(transaction)
                                                }
                                            >
                                                <FiTrash2 aria-hidden="true" />
                                            </IconButton>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {visibleTransactions.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6}>
                                        <Typography className="empty-copy">
                                            No transactions match these filters.
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </Box>
            </Paper>

            <TransactionDialog
                key={
                    dialogOpen
                        ? editingTransaction?.id || "new-transaction"
                        : "closed"
                }
                open={dialogOpen}
                month={month}
                transaction={editingTransaction}
                onClose={closeTransactionDialog}
                onSave={saveTransaction}
            />
            <ConfirmDeleteDialog
                open={Boolean(deleteTarget)}
                transaction={deleteTarget}
                onClose={() => setDeleteTarget(null)}
                onConfirm={confirmDelete}
            />
        </>
    );
};

export default TransactionsPage;
