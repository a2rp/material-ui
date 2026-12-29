// File: CheckoutDialog.jsx
// Purpose: Collect a patron and loan term before checking out an available book.

import { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    TextField,
} from "@mui/material";
import { FiArrowRight, FiBookOpen, FiX } from "react-icons/fi";

const CheckoutDialog = ({ open, onClose, books, patrons, selectedBookId = "", onCheckout }) => {
    // These values belong only to this form and reset when the dialog is reopened.
    const [bookId, setBookId] = useState(selectedBookId);
    const [patronId, setPatronId] = useState("");
    const [loanDays, setLoanDays] = useState("14");

    // Do not offer an already-loaned copy in the checkout form.
    const availableBooks = books.filter((book) => book.available);
    const canSubmit = Boolean(bookId && patronId);

    // Clear the patron and loan term before this form is used again.
    const closeDialog = () => {
        setBookId(selectedBookId);
        setPatronId("");
        setLoanDays("14");
        onClose();
    };

    const submitCheckout = () => {
        // The state owner confirms availability and returns true only after saving the loan.
        if (canSubmit && onCheckout({ bookId, patronId, loanDays })) closeDialog();
    };

    return (
        <Dialog
            open={open}
            onClose={closeDialog}
            fullWidth
            maxWidth="sm"
            disableScrollLock
            transitionDuration={0}
        >
            <DialogTitle className="dialog-title">
                <FiBookOpen aria-hidden="true" /> Check out a book
            </DialogTitle>
            <DialogContent className="dialog-content">
                <p className="dialog-description">
                    Choose an available title and the patron borrowing it.
                </p>
                <TextField
                    select
                    fullWidth
                    label="Book"
                    value={bookId}
                    onChange={(event) => setBookId(event.target.value)}
                    margin="normal"
                    slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                >
                    {availableBooks.map((book) => (
                        <MenuItem key={book.id} value={book.id}>
                            {book.title} · {book.author}
                        </MenuItem>
                    ))}
                    {availableBooks.length === 0 && (
                        <MenuItem disabled value="">
                            No books are available
                        </MenuItem>
                    )}
                </TextField>
                <TextField
                    select
                    fullWidth
                    label="Patron"
                    value={patronId}
                    onChange={(event) => setPatronId(event.target.value)}
                    margin="normal"
                    slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                >
                    {patrons.map((patron) => (
                        <MenuItem key={patron.id} value={patron.id}>
                            {patron.name}
                        </MenuItem>
                    ))}
                </TextField>
                <TextField
                    select
                    fullWidth
                    label="Loan period"
                    value={loanDays}
                    onChange={(event) => setLoanDays(event.target.value)}
                    margin="normal"
                    slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                >
                    <MenuItem value="7">7 days</MenuItem>
                    <MenuItem value="14">14 days</MenuItem>
                    <MenuItem value="21">21 days</MenuItem>
                </TextField>
            </DialogContent>
            <DialogActions className="dialog-actions">
                <Button startIcon={<FiX />} onClick={closeDialog}>
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    endIcon={<FiArrowRight />}
                    disabled={!canSubmit}
                    onClick={submitCheckout}
                >
                    Check out
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CheckoutDialog;
