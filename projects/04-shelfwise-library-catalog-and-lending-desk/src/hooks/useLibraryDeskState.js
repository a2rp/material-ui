// File: useLibraryDeskState.js
// Purpose: Keep this demo's catalog and lending actions in one in-memory state owner.

import { useState } from "react";

import { initialLoans, libraryBooks, libraryPatrons } from "../data/librarySeed.js";

const shiftDays = (value, days) => {
    const date = new Date(value);
    date.setDate(date.getDate() + days);
    return date.toISOString();
};

const useLibraryDeskState = () => {
    const [loans, setLoans] = useState(initialLoans);
    const [notice, setNotice] = useState("");

    // Add book and patron details only when the UI needs a complete loan row.
    const detailedLoans = loans.map((loan) => ({
        ...loan,
        book: libraryBooks.find((book) => book.id === loan.bookId),
        patron: libraryPatrons.find((patron) => patron.id === loan.patronId),
    }));

    const checkoutBook = ({ bookId, patronId, loanDays = 14 }) => {
        const book = libraryBooks.find((item) => item.id === bookId);
        const isAlreadyOut = loans.some(
            (loan) => loan.bookId === bookId && loan.status === "active",
        );

        if (!book || isAlreadyOut) {
            setNotice("That copy is not available right now.");
            return false;
        }

        const now = new Date().toISOString();
        const nextNumber =
            Math.max(...loans.map((loan) => Number(loan.id.replace("LN-", ""))), 3800) + 1;
        setLoans((current) => [
            {
                id: `LN-${nextNumber}`,
                bookId,
                patronId,
                checkedOutAt: now,
                dueAt: shiftDays(now, Number(loanDays)),
                status: "active",
                renewals: 0,
            },
            ...current,
        ]);
        setNotice(`${book.title} was checked out.`);
        return true;
    };

    const returnBook = (loanId) => {
        const loan = detailedLoans.find((item) => item.id === loanId);
        setLoans((current) =>
            current.map((item) =>
                item.id === loanId
                    ? { ...item, status: "returned", returnedAt: new Date().toISOString() }
                    : item,
            ),
        );
        if (loan?.book) setNotice(`${loan.book.title} was marked as returned.`);
    };

    const renewLoan = (loanId) => {
        const loan = detailedLoans.find((item) => item.id === loanId);
        if (!loan || loan.status !== "active") return;
        setLoans((current) =>
            current.map((item) =>
                item.id === loanId
                    ? { ...item, dueAt: shiftDays(item.dueAt, 7), renewals: item.renewals + 1 }
                    : item,
            ),
        );
        setNotice(`${loan.book.title} was renewed for 7 more days.`);
    };

    const closeNotice = () => setNotice("");

    return {
        books: libraryBooks,
        patrons: libraryPatrons,
        loans: detailedLoans,
        notice,
        checkoutBook,
        returnBook,
        renewLoan,
        closeNotice,
    };
};

export default useLibraryDeskState;
