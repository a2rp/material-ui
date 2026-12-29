// File: OverviewPage.jsx
// Purpose: Summarize shelf availability and show the loans that need the desk's attention.

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Box, Button, Paper, Typography } from "@mui/material";
import {
    FiAlertCircle,
    FiArrowRight,
    FiBookOpen,
    FiCalendar,
    FiCheckCircle,
    FiClock,
    FiPlus,
    FiUsers,
} from "react-icons/fi";

import CheckoutDialog from "../components/app/CheckoutDialog.jsx";
import BookCover from "../components/ui/BookCover.jsx";
import MetricCard from "../components/ui/MetricCard.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";

const formatDate = (value) =>
    new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(value));

const OverviewPage = ({ desk }) => {
    // Keep the checkout dialog local to this page; loan data remains in the shared hook.
    const [checkoutOpen, setCheckoutOpen] = useState(false);

    // A book is available when no active loan points to its ID.
    const availableBooks = desk.books.map((book) => ({
        ...book,
        available: !desk.loans.some((loan) => loan.bookId === book.id && loan.status === "active"),
    }));
    // Due dates are calculated from the live demo records so the summary stays current.
    const activeLoans = desk.loans.filter((loan) => loan.status === "active");
    const overdueLoans = activeLoans.filter((loan) => new Date(loan.dueAt) < new Date());
    const attentionLoans = [...activeLoans]
        .sort((first, second) => new Date(first.dueAt) - new Date(second.dueAt))
        .slice(0, 4);

    return (
        <>
            <PageIntro
                eyebrow="LIBRARY OPERATIONS"
                title="Your desk, at a glance"
                description="Keep the collection moving with a clear view of what is on the shelf and what is out."
                icon={FiBookOpen}
                action={
                    <Button
                        variant="contained"
                        startIcon={<FiPlus />}
                        onClick={() => setCheckoutOpen(true)}
                    >
                        Check out a book
                    </Button>
                }
            />

            <Box className="metric-grid">
                <MetricCard
                    icon={FiBookOpen}
                    label="Catalog titles"
                    value={desk.books.length}
                    note="Across the collection"
                />
                <MetricCard
                    icon={FiCheckCircle}
                    label="Available now"
                    value={availableBooks.filter((book) => book.available).length}
                    note="Ready to check out"
                    tone="mint"
                />
                <MetricCard
                    icon={FiUsers}
                    label="Books on loan"
                    value={activeLoans.length}
                    note="Active patron loans"
                    tone="blue"
                />
                <MetricCard
                    icon={FiAlertCircle}
                    label="Past due"
                    value={overdueLoans.length}
                    note="Need a follow-up"
                    tone="amber"
                />
            </Box>

            <Box className="overview-grid">
                <Paper className="content-panel attention-panel" elevation={0}>
                    <Box className="section-heading">
                        <Box>
                            <Typography component="h2" variant="h5">
                                <FiClock aria-hidden="true" /> Due date watch
                            </Typography>
                            <Typography color="text.secondary">
                                A short list of active loans sorted by due date.
                            </Typography>
                        </Box>
                        <Button
                            component={NavLink}
                            to="/loans"
                            endIcon={<FiArrowRight />}
                            data-title="Open all loans"
                        >
                            All loans
                        </Button>
                    </Box>
                    <Box className="attention-list">
                        {attentionLoans.map((loan) => {
                            const overdue = new Date(loan.dueAt) < new Date();
                            return (
                                <Box className="attention-item" key={loan.id}>
                                    <Box className="attention-item__icon">
                                        <FiBookOpen aria-hidden="true" />
                                    </Box>
                                    <Box className="attention-item__copy">
                                        <Typography className="attention-item__title">
                                            {loan.book.title}
                                        </Typography>
                                        <Typography>
                                            {loan.patron.name} <span>·</span> {loan.id}
                                        </Typography>
                                    </Box>
                                    <Box className="attention-item__due">
                                        <StatusChip
                                            label={overdue ? "Past due" : "Due soon"}
                                            tone={overdue ? "overdue" : "due"}
                                        />
                                        <Typography>Due {formatDate(loan.dueAt)}</Typography>
                                    </Box>
                                </Box>
                            );
                        })}
                        {attentionLoans.length === 0 && (
                            <Typography className="muted-empty">
                                No active loans need attention.
                            </Typography>
                        )}
                    </Box>
                </Paper>

                <Paper className="content-panel quick-panel" elevation={0}>
                    <Typography component="h2" variant="h5">
                        <FiCalendar aria-hidden="true" /> Desk shortcuts
                    </Typography>
                    <Typography color="text.secondary">Go straight to a common task.</Typography>
                    <Box className="shortcut-list">
                        <Button
                            className="shortcut-button"
                            component={NavLink}
                            to="/catalog"
                            data-title="Find a book in the catalog"
                        >
                            <span className="shortcut-button__icon">
                                <FiBookOpen aria-hidden="true" />
                            </span>
                            <span>
                                <strong>Browse the catalog</strong>
                                <small>Search titles and check availability</small>
                            </span>
                            <FiArrowRight aria-hidden="true" />
                        </Button>
                        <Button
                            className="shortcut-button"
                            component={NavLink}
                            to="/loans?status=overdue"
                            data-title="Review past-due books"
                        >
                            <span className="shortcut-button__icon shortcut-button__icon--warm">
                                <FiAlertCircle aria-hidden="true" />
                            </span>
                            <span>
                                <strong>Review past-due loans</strong>
                                <small>{overdueLoans.length} currently need attention</small>
                            </span>
                            <FiArrowRight aria-hidden="true" />
                        </Button>
                    </Box>
                </Paper>
            </Box>

            <Paper className="content-panel collection-panel" elevation={0}>
                <Box className="section-heading">
                    <Box>
                        <Typography component="h2" variant="h5">
                            <FiBookOpen aria-hidden="true" /> New and notable
                        </Typography>
                        <Typography color="text.secondary">
                            A few titles from the Shelfwise collection.
                        </Typography>
                    </Box>
                    <Button
                        component={NavLink}
                        to="/catalog"
                        endIcon={<FiArrowRight />}
                        data-title="Explore every catalog title"
                    >
                        Explore catalog
                    </Button>
                </Box>
                <Box className="featured-books">
                    {desk.books.slice(0, 4).map((book) => (
                        <Box className="featured-book" key={book.id}>
                            <BookCover book={book} size="featured" />
                        </Box>
                    ))}
                </Box>
            </Paper>

            {checkoutOpen && (
                <CheckoutDialog
                    open
                    onClose={() => setCheckoutOpen(false)}
                    books={availableBooks}
                    patrons={desk.patrons}
                    onCheckout={desk.checkoutBook}
                />
            )}
        </>
    );
};

export default OverviewPage;
