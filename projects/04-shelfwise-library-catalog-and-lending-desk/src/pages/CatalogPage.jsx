// File: CatalogPage.jsx
// Purpose: Search, filter, inspect, and check out titles from the library catalog.

import { useState } from "react";
import {
    Box,
    Button,
    InputAdornment,
    MenuItem,
    Paper,
    TextField,
    ToggleButton,
    ToggleButtonGroup,
    Typography,
} from "@mui/material";
import { FiBookOpen, FiGrid, FiList, FiPlus, FiSearch, FiSliders, FiX } from "react-icons/fi";

import BookDetailsDialog from "../components/app/BookDetailsDialog.jsx";
import CheckoutDialog from "../components/app/CheckoutDialog.jsx";
import BookCover from "../components/ui/BookCover.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";

const categories = [
    "All categories",
    "Fiction",
    "Nature",
    "Science",
    "Technology",
    "Cooking",
    "History",
    "Wellbeing",
];

const CatalogPage = ({ desk }) => {
    // Search and display preferences belong to the catalog screen only.
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All categories");
    const [availability, setAvailability] = useState("all");
    const [layout, setLayout] = useState("grid");
    const [selectedBookId, setSelectedBookId] = useState("");
    const [checkoutBookId, setCheckoutBookId] = useState("");
    const [checkoutOpen, setCheckoutOpen] = useState(false);

    // Availability comes from current loans, so the catalog cannot get out of sync.
    const books = desk.books.map((book) => ({
        ...book,
        available: !desk.loans.some((loan) => loan.bookId === book.id && loan.status === "active"),
    }));
    // Apply all three filters to the same list before rendering cards.
    const filteredBooks = books.filter((book) => {
        const query = search.trim().toLowerCase();
        const matchesSearch =
            !query ||
            `${book.title} ${book.author} ${book.category} ${book.summary}`
                .toLowerCase()
                .includes(query);
        const matchesCategory = category === "All categories" || book.category === category;
        const matchesAvailability =
            availability === "all" ||
            (availability === "available" ? book.available : !book.available);
        return matchesSearch && matchesCategory && matchesAvailability;
    });
    const selectedBook = books.find((book) => book.id === selectedBookId);

    // Close book details before opening checkout, and keep a chosen title preselected.
    const startCheckout = (bookId = "") => {
        setSelectedBookId("");
        setCheckoutBookId(bookId);
        setCheckoutOpen(true);
    };

    return (
        <>
            <PageIntro
                eyebrow="COLLECTION"
                title="Library catalog"
                description="Find a title, check its availability, and open its details before lending it out."
                icon={FiBookOpen}
                action={
                    <Button
                        variant="contained"
                        startIcon={<FiPlus />}
                        onClick={() => startCheckout()}
                    >
                        Check out a book
                    </Button>
                }
            />

            <Paper className="catalog-toolbar content-panel" elevation={0}>
                <TextField
                    className="catalog-search"
                    type="search"
                    size="small"
                    label="Search titles, authors, and subjects"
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
                <TextField
                    select
                    size="small"
                    label="Category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                >
                    {categories.map((item) => (
                        <MenuItem value={item} key={item}>
                            {item}
                        </MenuItem>
                    ))}
                </TextField>
                <ToggleButtonGroup
                    exclusive
                    size="small"
                    value={availability}
                    onChange={(_, value) => value && setAvailability(value)}
                    aria-label="Filter catalog by availability"
                >
                    <ToggleButton value="all">
                        All <span className="toggle-count">{books.length}</span>
                    </ToggleButton>
                    <ToggleButton value="available">Available</ToggleButton>
                    <ToggleButton value="checked-out">On loan</ToggleButton>
                </ToggleButtonGroup>
                <ToggleButtonGroup
                    exclusive
                    size="small"
                    value={layout}
                    onChange={(_, value) => value && setLayout(value)}
                    aria-label="Catalog layout"
                >
                    <ToggleButton value="grid" aria-label="Grid view">
                        <FiGrid />
                    </ToggleButton>
                    <ToggleButton value="list" aria-label="List view">
                        <FiList />
                    </ToggleButton>
                </ToggleButtonGroup>
            </Paper>

            <Box className="catalog-results-heading">
                <Typography>
                    <strong>{filteredBooks.length}</strong>{" "}
                    {filteredBooks.length === 1 ? "title" : "titles"} shown
                </Typography>
                {(search || category !== "All categories" || availability !== "all") && (
                    <Button
                        startIcon={<FiX />}
                        onClick={() => {
                            setSearch("");
                            setCategory("All categories");
                            setAvailability("all");
                        }}
                    >
                        Clear filters
                    </Button>
                )}
            </Box>

            {filteredBooks.length > 0 ? (
                <Box className={`book-grid${layout === "list" ? " book-grid--list" : ""}`}>
                    {filteredBooks.map((book) => (
                        <Paper className="book-card" elevation={0} key={book.id}>
                            <button
                                className="book-card__cover-button"
                                type="button"
                                onClick={() => setSelectedBookId(book.id)}
                                aria-label={`View ${book.title} details`}
                                data-title="View book details"
                            >
                                <BookCover book={book} />
                            </button>
                            <Box className="book-card__body">
                                <Box className="book-card__heading">
                                    <Typography className="book-card__category">
                                        {book.category} · {book.year}
                                    </Typography>
                                    <StatusChip
                                        label={book.available ? "Available" : "On loan"}
                                        tone={book.available ? "available" : "unavailable"}
                                    />
                                </Box>
                                <Typography component="h2" variant="h6">
                                    {book.title}
                                </Typography>
                                <Typography color="text.secondary">by {book.author}</Typography>
                                <Typography className="book-card__summary">
                                    {book.summary}
                                </Typography>
                                <Box className="book-card__actions">
                                    <Button
                                        size="small"
                                        onClick={() => setSelectedBookId(book.id)}
                                        data-title={`View details for ${book.title}`}
                                    >
                                        Details
                                    </Button>
                                    <Button
                                        size="small"
                                        variant={book.available ? "contained" : "outlined"}
                                        disabled={!book.available}
                                        startIcon={<FiPlus />}
                                        onClick={() => startCheckout(book.id)}
                                        data-title={`Check out ${book.title}`}
                                    >
                                        Check out
                                    </Button>
                                </Box>
                            </Box>
                        </Paper>
                    ))}
                </Box>
            ) : (
                <EmptyState
                    icon={FiSliders}
                    title="No titles match those filters"
                    description="Try a different search, subject, or availability setting."
                    actionLabel="Clear filters"
                    onAction={() => {
                        setSearch("");
                        setCategory("All categories");
                        setAvailability("all");
                    }}
                />
            )}

            <BookDetailsDialog
                book={selectedBook}
                open={Boolean(selectedBook)}
                onClose={() => setSelectedBookId("")}
                onCheckout={startCheckout}
            />
            {checkoutOpen && (
                <CheckoutDialog
                    open
                    onClose={() => setCheckoutOpen(false)}
                    books={books}
                    patrons={desk.patrons}
                    selectedBookId={checkoutBookId}
                    onCheckout={desk.checkoutBook}
                />
            )}
        </>
    );
};

export default CatalogPage;
