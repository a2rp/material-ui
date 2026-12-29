// File: BookCover.jsx
// Purpose: Draw a small original cover illustration for fictional demo books.

import { Box, Typography } from "@mui/material";

const BookCover = ({ book, size = "card" }) => (
    <Box
        className={`book-cover book-cover--${size} book-cover--${book.motif}`}
        sx={{ "--cover-color": book.color }}
        role="img"
        aria-label={`Illustrated cover for ${book.title}`}
    >
        <Box className="book-cover__art" aria-hidden="true">
            <span />
            <span />
            <span />
        </Box>
        <Typography className="book-cover__title">{book.title}</Typography>
        <Typography className="book-cover__author">{book.author}</Typography>
        <Box className="book-cover__spine" aria-hidden="true" />
    </Box>
);

export default BookCover;
