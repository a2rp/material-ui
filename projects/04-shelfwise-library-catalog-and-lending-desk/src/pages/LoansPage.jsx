// File: LoansPage.jsx
// Purpose: Search current and returned loans, renew an active loan, or confirm a return.

import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
    Box,
    Button,
    InputAdornment,
    Paper,
    Tab,
    Tabs,
    TextField,
    Typography,
} from "@mui/material";
import { FiBookOpen, FiCalendar, FiCheck, FiRotateCcw, FiSearch, FiUser } from "react-icons/fi";

import ReturnConfirmationDialog from "../components/app/ReturnConfirmationDialog.jsx";
import BookCover from "../components/ui/BookCover.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";

const filters = [
    { value: "all", label: "All loans" },
    { value: "active", label: "On loan" },
    { value: "overdue", label: "Past due" },
    { value: "returned", label: "Returned" },
];

const formatDate = (value) =>
    new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(
        new Date(value),
    );

const LoansPage = ({ desk }) => {
    // Keep the chosen loan status in the address bar so the view can be shared or refreshed.
    const [searchParams, setSearchParams] = useSearchParams();
    const currentFilter = filters.some((filter) => filter.value === searchParams.get("status"))
        ? searchParams.get("status")
        : "all";
    const [search, setSearch] = useState("");
    const [returningLoanId, setReturningLoanId] = useState("");
    const activeLoanCount = desk.loans.filter((loan) => loan.status === "active").length;
    const overdueLoanCount = desk.loans.filter(
        (loan) => loan.status === "active" && new Date(loan.dueAt) < new Date(),
    ).length;

    // Search the book, author, patron, and loan number within the selected status.
    const visibleLoans = desk.loans
        .filter((loan) => {
            const overdue = loan.status === "active" && new Date(loan.dueAt) < new Date();
            const query = search.trim().toLowerCase();
            const matchesFilter =
                currentFilter === "all" ||
                (currentFilter === "active" && loan.status === "active") ||
                (currentFilter === "overdue" && overdue) ||
                (currentFilter === "returned" && loan.status === "returned");
            const matchesSearch =
                !query ||
                `${loan.book.title} ${loan.book.author} ${loan.patron.name} ${loan.id}`
                    .toLowerCase()
                    .includes(query);
            return matchesFilter && matchesSearch;
        })
        .sort((first, second) => new Date(first.dueAt) - new Date(second.dueAt));

    const returningLoan = desk.loans.find((loan) => loan.id === returningLoanId);
    // Clicking the active tab updates the URL instead of creating a second filter state.
    const changeFilter = (_, value) => {
        if (value) setSearchParams(value === "all" ? {} : { status: value }, { replace: true });
    };

    const confirmReturn = () => {
        if (returningLoanId) desk.returnBook(returningLoanId);
        setReturningLoanId("");
    };

    return (
        <>
            <PageIntro
                eyebrow="CIRCULATION"
                title="Loans and returns"
                description="Keep track of who has each title, what is due next, and which copies have come back."
                icon={FiCalendar}
            />

            <Paper className="loan-workspace content-panel" elevation={0}>
                <Box className="loan-workspace__summary">
                    <Box>
                        <Typography component="strong">{activeLoanCount}</Typography>
                        <span>active loans</span>
                    </Box>
                    <Box>
                        <Typography component="strong">{overdueLoanCount}</Typography>
                        <span>past due</span>
                    </Box>
                    <Box>
                        <Typography component="strong">
                            {desk.loans.filter((loan) => loan.status === "returned").length}
                        </Typography>
                        <span>returned in demo</span>
                    </Box>
                </Box>
                <Box className="loan-filters">
                    <Tabs value={currentFilter} onChange={changeFilter} aria-label="Filter loans">
                        {filters.map((filter) => (
                            <Tab key={filter.value} value={filter.value} label={filter.label} />
                        ))}
                    </Tabs>
                    <TextField
                        className="loan-search"
                        type="search"
                        size="small"
                        label="Search books, patrons, or loan ID"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <FiSearch aria-hidden="true" />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />
                </Box>

                <Box className="loan-list" aria-live="polite">
                    {visibleLoans.map((loan) => {
                        const overdue =
                            loan.status === "active" && new Date(loan.dueAt) < new Date();
                        const statusLabel =
                            loan.status === "returned"
                                ? "Returned"
                                : overdue
                                  ? "Past due"
                                  : "On loan";
                        const tone =
                            loan.status === "returned" ? "returned" : overdue ? "overdue" : "due";
                        return (
                            <Box className="loan-row" key={loan.id}>
                                <BookCover book={loan.book} size="small" />
                                <Box className="loan-row__book">
                                    <Typography component="h2">{loan.book.title}</Typography>
                                    <Typography>
                                        {loan.book.author} <span>·</span> {loan.id}
                                    </Typography>
                                </Box>
                                <Box className="loan-row__patron">
                                    <Typography>
                                        <FiUser aria-hidden="true" /> {loan.patron.name}
                                    </Typography>
                                    <Typography>{loan.patron.email}</Typography>
                                </Box>
                                <Box className="loan-row__dates">
                                    <Typography>
                                        <FiCalendar aria-hidden="true" /> Due{" "}
                                        {formatDate(loan.dueAt)}
                                    </Typography>
                                    <Typography>
                                        Checked out {formatDate(loan.checkedOutAt)}
                                    </Typography>
                                </Box>
                                <Box className="loan-row__status">
                                    <StatusChip label={statusLabel} tone={tone} />
                                    {loan.renewals > 0 && (
                                        <Typography>{loan.renewals} renewal</Typography>
                                    )}
                                </Box>
                                <Box className="loan-row__actions">
                                    {loan.status === "active" && (
                                        <>
                                            <Button
                                                className="icon-action"
                                                aria-label={`Renew ${loan.book.title}`}
                                                data-title="Renew for 7 days"
                                                onClick={() => desk.renewLoan(loan.id)}
                                            >
                                                <FiRotateCcw aria-hidden="true" />
                                            </Button>
                                            <Button
                                                className="icon-action icon-action--return"
                                                aria-label={`Return ${loan.book.title}`}
                                                data-title="Mark as returned"
                                                onClick={() => setReturningLoanId(loan.id)}
                                            >
                                                <FiCheck aria-hidden="true" />
                                            </Button>
                                        </>
                                    )}
                                </Box>
                            </Box>
                        );
                    })}
                    {visibleLoans.length === 0 && (
                        <EmptyState
                            icon={FiBookOpen}
                            title="No loans found"
                            description="Try another search or choose a different loan status."
                            actionLabel="Show all loans"
                            onAction={() => {
                                setSearch("");
                                setSearchParams({}, { replace: true });
                            }}
                        />
                    )}
                </Box>
                {visibleLoans.length > 0 && (
                    <Typography className="loan-results-count">
                        Showing {visibleLoans.length} of {desk.loans.length} loans
                    </Typography>
                )}
            </Paper>

            <ReturnConfirmationDialog
                loan={returningLoan}
                open={Boolean(returningLoanId)}
                onClose={() => setReturningLoanId("")}
                onConfirm={confirmReturn}
            />
        </>
    );
};

export default LoansPage;
