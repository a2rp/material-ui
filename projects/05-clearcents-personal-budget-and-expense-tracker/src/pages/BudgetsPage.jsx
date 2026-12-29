// File: BudgetsPage.jsx
// Purpose: Compare category spending with monthly limits and edit those limits.

import { useState } from "react";
import { Box, IconButton, LinearProgress, Paper, Typography } from "@mui/material";
import { FiEdit2, FiTarget, FiTrendingDown } from "react-icons/fi";

import BudgetDialog from "../components/app/BudgetDialog.jsx";
import MetricCard from "../components/ui/MetricCard.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import {
    formatCurrency,
    formatMonth,
    getCategorySpending,
    getMonthlySummary,
} from "../utils/financeHelpers.js";

const BudgetsPage = ({ budgetState }) => {
    const { transactions, budgets, month, saveBudget } = budgetState;
    const [selectedBudget, setSelectedBudget] = useState(null);
    const summary = getMonthlySummary(transactions, budgets, month);
    const spending = getCategorySpending(transactions, month);

    // A negative value shows that total spending has passed the combined plan.
    const remainingBudget = summary.budgetTotal - summary.spending;

    return (
        <>
            <PageIntro
                eyebrow="MONTHLY PLAN"
                title="Budgets"
                description={
                    "Set simple category limits and see how " +
                    formatMonth(month) +
                    " spending compares."
                }
                icon={FiTarget}
            />

            <Box className="metric-grid metric-grid--three">
                <MetricCard
                    icon={FiTarget}
                    label="Planned for the month"
                    value={formatCurrency(summary.budgetTotal)}
                    note="Total across category limits"
                    tone="blue"
                />
                <MetricCard
                    icon={FiTrendingDown}
                    label="Spent so far"
                    value={formatCurrency(summary.spending)}
                    note="Recorded expenses this month"
                    tone="amber"
                />
                <MetricCard
                    icon={FiTarget}
                    label="Budget remaining"
                    value={formatCurrency(remainingBudget)}
                    note={
                        remainingBudget < 0
                            ? "Spending is above the plan"
                            : "Available within the plan"
                    }
                    tone={remainingBudget < 0 ? "rose" : "green"}
                />
            </Box>

            <Paper className="content-panel budgets-panel" elevation={0}>
                <Box className="section-heading budgets-heading">
                    <Box>
                        <Typography component="h2" variant="h6">
                            Category limits
                        </Typography>
                        <Typography className="section-subtitle">
                            Edit any limit to match your plan for this month.
                        </Typography>
                    </Box>
                    <Typography className="budget-heading-total">
                        Total: {formatCurrency(summary.budgetTotal)}
                    </Typography>
                </Box>

                <Box className="budget-card-grid">
                    {budgets.map((budget) => {
                        const spent = spending[budget.category] || 0;
                        const percent =
                            budget.monthlyLimit > 0
                                ? Math.round((spent / budget.monthlyLimit) * 100)
                                : 0;
                        const remaining = budget.monthlyLimit - spent;

                        return (
                            <Paper
                                className="budget-card"
                                elevation={0}
                                key={budget.category}
                            >
                                <Box className="budget-card__heading">
                                    <Box className="budget-card__category">
                                        <span
                                            className="budget-card__dot"
                                            style={{ backgroundColor: budget.color }}
                                        />
                                        <Typography component="h3">
                                            {budget.category}
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        className="action-icon"
                                        aria-label={"Edit " + budget.category + " budget"}
                                        data-title="Edit budget"
                                        onClick={() => setSelectedBudget(budget)}
                                    >
                                        <FiEdit2 aria-hidden="true" />
                                    </IconButton>
                                </Box>

                                <Box className="budget-card__numbers">
                                    <Typography>{formatCurrency(spent)} spent</Typography>
                                    <Typography>
                                        of {formatCurrency(budget.monthlyLimit)}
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
                                <Typography
                                    className={
                                        "budget-card__remaining" +
                                        (remaining < 0
                                            ? " budget-card__remaining--over"
                                            : "")
                                    }
                                >
                                    {remaining < 0
                                        ? formatCurrency(Math.abs(remaining)) +
                                          " over the limit"
                                        : formatCurrency(remaining) +
                                          " left · " +
                                          percent +
                                          "% used"}
                                </Typography>
                            </Paper>
                        );
                    })}
                </Box>
            </Paper>

            <BudgetDialog
                key={selectedBudget?.category || "closed"}
                budget={selectedBudget}
                open={Boolean(selectedBudget)}
                onClose={() => setSelectedBudget(null)}
                onSave={saveBudget}
            />
        </>
    );
};

export default BudgetsPage;
