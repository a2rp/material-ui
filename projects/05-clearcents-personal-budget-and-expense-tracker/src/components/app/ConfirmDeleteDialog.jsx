// File: ConfirmDeleteDialog.jsx
// Purpose: Ask before permanently removing a transaction from this demo session.

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import { FiTrash2, FiX } from "react-icons/fi";

const ConfirmDeleteDialog = ({ transaction, open, onClose, onConfirm }) => (
    <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="xs"
        disableScrollLock
        transitionDuration={0}
        aria-labelledby="delete-dialog-title"
    >
        <DialogTitle id="delete-dialog-title">Remove this transaction?</DialogTitle>
        <DialogContent>
            <Typography>
                {transaction?.description || "This transaction"} will be removed from the current demo session.
            </Typography>
        </DialogContent>
        <DialogActions className="dialog-actions">
            <Button onClick={onClose} startIcon={<FiX aria-hidden="true" />}>Cancel</Button>
            <Button color="error" variant="contained" onClick={onConfirm} startIcon={<FiTrash2 aria-hidden="true" />}>
                Remove transaction
            </Button>
        </DialogActions>
    </Dialog>
);

export default ConfirmDeleteDialog;
