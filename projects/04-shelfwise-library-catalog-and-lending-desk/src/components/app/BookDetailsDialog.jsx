// File: BookDetailsDialog.jsx
// Purpose: Show a selected catalog entry and offer the matching checkout action.

import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
} from "@mui/material";
import { FiBookOpen, FiCalendar, FiHash, FiUser } from "react-icons/fi";

import BookCover from "../ui/BookCover.jsx";
import StatusChip from "../ui/StatusChip.jsx";

const BookDetailsDialog = ({ book, open, onClose, onCheckout }) => {
    if (!book) return null;

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            disableScrollLock
            transitionDuration={0}
        >
            <DialogTitle className="dialog-title">
                <FiBookOpen aria-hidden="true" /> Book details
            </DialogTitle>
            <DialogContent className="book-detail-dialog">
                <BookCover book={book} size="detail" />
                <Box className="book-detail-dialog__copy">
                    <StatusChip
                        label={book.available ? "Available" : "Checked out"}
                        tone={book.available ? "available" : "unavailable"}
                    />
                    <Typography component="h2" variant="h5">
                        {book.title}
                    </Typography>
                    <Typography color="text.secondary">{book.summary}</Typography>
                    <Box className="book-detail-meta">
                        <span>
                            <FiUser aria-hidden="true" /> {book.author}
                        </span>
                        <span>
                            <FiCalendar aria-hidden="true" /> Published {book.year}
                        </span>
                        <span>
                            <FiHash aria-hidden="true" /> {book.isbn}
                        </span>
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions className="dialog-actions">
                <Button onClick={onClose}>Close</Button>
                <Button
                    variant="contained"
                    disabled={!book.available}
                    onClick={() => onCheckout(book.id)}
                >
                    Check out
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default BookDetailsDialog;
