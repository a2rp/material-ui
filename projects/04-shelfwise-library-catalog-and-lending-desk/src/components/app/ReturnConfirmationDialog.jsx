// File: ReturnConfirmationDialog.jsx
// Purpose: Confirm a circulation change before marking a loan as returned.

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { FiArrowLeft, FiCheck, FiRotateCcw } from "react-icons/fi";

const ReturnConfirmationDialog = ({ loan, open, onClose, onConfirm }) => (
    <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="xs"
        disableScrollLock
        transitionDuration={0}
    >
        <DialogTitle className="dialog-title">
            <FiRotateCcw aria-hidden="true" /> Return this book?
        </DialogTitle>
        <DialogContent className="dialog-content">
            <p className="dialog-description">
                {loan ? (
                    <>
                        <strong>{loan.book.title}</strong> will be marked as returned by{" "}
                        {loan.patron.name}.
                    </>
                ) : (
                    "Confirm this return."
                )}
            </p>
        </DialogContent>
        <DialogActions className="dialog-actions">
            <Button startIcon={<FiArrowLeft />} onClick={onClose}>
                Cancel
            </Button>
            <Button variant="contained" startIcon={<FiCheck />} onClick={onConfirm}>
                Confirm return
            </Button>
        </DialogActions>
    </Dialog>
);

export default ReturnConfirmationDialog;
