// File: OverviewPage.jsx
// Purpose: Summarize income, spending, category budgets, and recent activity.

import { Box, Button, LinearProgress, Paper, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import {
    FiArrowRight,
    FiCalendar,
    FiCreditCard,
    FiTrendingDown,
    FiTrendingUp,
} from "react-icons/fi";

import MetricCard from "../components/ui/MetricCard.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import {
    formatCurrency,
    formatDate,
    formatMonth,
    getCategorySpending,
    getMonthlySummary,
} from "../utils/financeHelpers.js";

const OverviewPage = ({ budgetState }) => {
    const { transactions, budgets, month } = budgetState;
    const summary = getMonthlySummary(transactions, budgets, month);
    const categorySpending = getCategorySpending(transactions, month);
    const recentTransactions = summary.monthTransactions.slice(0, 5);

    // Show the four categories with the most recorded spending first.
    const activeBudgets = budgets
        .map((budget) => ({
            ...budget,
            spent: categorySpending[budget.category] || 0,
        }))
        .sort((first, second) => second.spent - first.spent)
        .slice(0, 4);

    const budgetUsedPercent = Math.round(
        (summary.spending / Math.max(summary.budgetTotal, 1)) * 100,
    );

    return (
        <>
            <PageIntro
                eyebrow="MONEY OVERVIEW"
                title="Your money, at a glance"
                description={
                    "A clear monthly view of income, spending, and the budget " +
                    "limits you set for " +
                    formatMonth(month) +
                    "."
                }
                icon={FiCreditCard}
                action={
                    <Button
                        className="route-button"
                        component={NavLink}
                        to="/transactions"
                        data-title="Open transactions"
                        variant="contained"
                        startIcon={<FiArrowRight aria-hidden="true" />}
                    >
                        Manage transactions
                    </Button>
                }
            />

            <Box className="metric-grid">
                <MetricCard
                    icon={FiTrendingUp}
                    label="Money in"
                    value={formatCurrency(summary.income)}
                    note="Income recorded this month"
                    tone="green"
                />
                <MetricCard
                    icon={FiTrendingDown}
                    label="Money out"
                    value={formatCurrency(summary.spending)}
                    note="Expenses recorded this month"
                    tone="amber"
                />
                <MetricCard
                    icon={FiCalendar}
                    label="Monthly budget"
                    value={formatCurrency(summary.budgetTotal)}
                    note={budgetUsedPercent + "% used so far"}
                    tone="blue"
                />
                <MetricCard
                    icon={FiCreditCard}
                    label="Still available"
                    value={formatCurrency(summary.available)}
                    note={Math.round(summary.savingsRate) + "% of income remains"}
                    tone="plum"
                />
            </Box>

            <Box className="overview-grid">
                <Paper className="content-panel overview-panel" elevation={0}>
                    <Box className="section-heading">
                        <Box>
                            <Typography component="h2" variant="h6">
                                Spending by category
                            </Typography>
                            <Typography className="section-subtitle">
                                Compare each category with its monthly limit.
                            </Typography>
                        </Box>
                        <Button
                            className="route-button"
                            component={NavLink}
                            to="/budgets"
                            data-title="Open budgets"
                            endIcon={<FiArrowRight aria-hidden="true" />}
                        >
                            Budgets
                        </Button>
                    </Box>

                    <Box className="overview-budget-list">
                        {activeBudgets.map((budget) => {
                            const percent =
                                budget.monthlyLimit > 0
                                    ? Math.round(
                                          (budget.spent / budget.monthlyLimit) * 100,
                                      )
                                    : 0;

                            return (
                                <Box
                                    className="overview-budget-row"
                                    key={budget.category}
                                >
                                    <Box className="overview-budget-row__labels">
                                        <Typography>{budget.category}</Typography>
                                        <Typography>
                                            {formatCurrency(budget.spent)} of{" "}
                                            {formatCurrency(budget.monthlyLimit)}
                                        </Typography>
                                    </Box>
                                    <LinearProgress
                                        className="budget-progress"
                                        variant="determinate"
                                        value={Math.min(percent, 100)}
                                        sx={{
                                            "& .MuiLinearProgress-bar": {
                                                backgroundColor: budget.color,
                                            },
                                        }}
                                        aria-label={
                                            budget.category +
                                            " budget " +
                                            percent +
                                            "% used"
                                        }
                                    />
                                </Box>
                            );
                        })}
                    </Box>
                </Paper>

                <Paper className="content-panel overview-panel" elevation={0}>
                    <Box className="section-heading">
                        <Box>
                            <Typography component="h2" variant="h6">
                                Recent transactions
                            </Typography>
                            <Typography className="section-subtitle">
                                The latest entries for {formatMonth(month)}.
                            </Typography>
                        </Box>
                        <Button
                            className="route-button"
                            component={NavLink}
                            to="/transactions"
                            data-title="View all transactions"
                            endIcon={<FiArrowRight aria-hidden="true" />}
                        >
                            All activity
                        </Button>
                    </Box>

                    <Box className="recent-list">
                        {recentTransactions.length === 0 ? (
                            <Typography className="empty-copy">
                                No transactions recorded for this month.
                            </Typography>
                        ) : (
                            recentTransactions.map((transaction) => (
                                <Box className="recent-row" key={transaction.id}>
                                    <Box className="recent-row__icon">
                                        <FiCalendar aria-hidden="true" />
                                    </Box>
                                    <Box className="recent-row__copy">
                                        <Typography>
                                            {transaction.description}
                                        </Typography>
                                        <Typography>
                                            {transaction.category} ·{" "}
                                            {formatDate(transaction.date)}
                                        </Typography>
                                    </Box>
                                    <Typography
                                        className={
                                            "recent-row__amount recent-row__amount--" +
                                            transaction.type
                                        }
                                    >
                                        {transaction.type === "income" ? "+" : "−"}
                                        {formatCurrency(transaction.amount)}
                                    </Typography>
                                </Box>
                            ))
                        )}
                    </Box>
                </Paper>
            </Box>

            <Paper className="summary-strip" elevation={0}>
                <Box>
                    <Typography className="summary-strip__eyebrow">
                        A simple monthly check-in
                    </Typography>
                    <Typography component="h2" variant="h6">
                        You have {formatCurrency(summary.available)} after recorded
                        spending.
                    </Typography>
                    <Typography className="section-subtitle">
                        This is a demo summary based on the entries shown here.
                    </Typography>
                </Box>
                <Button
                    className="route-button"
                    component={NavLink}
                    to="/guide"
                    data-title="Open project guide"
                    endIcon={<FiArrowRight aria-hidden="true" />}
                >
                    How this demo works
                </Button>
            </Paper>
        </>
    );
};

export default OverviewPage;
