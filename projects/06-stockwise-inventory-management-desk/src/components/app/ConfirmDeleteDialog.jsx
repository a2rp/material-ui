// File: ConfirmDeleteDialog.jsx
// Purpose: Ask for clear confirmation before permanently removing an item from the demo list.

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { FiAlertTriangle } from "react-icons/fi";

const ConfirmDeleteDialog = ({ item, onClose, onConfirm }) => (
    <Dialog
        open={Boolean(item)}
        onClose={onClose}
        disableScrollLock
        transitionDuration={0}
        fullWidth
        maxWidth="xs"
        aria-labelledby="delete-item-dialog-title"
    >
        <DialogTitle id="delete-item-dialog-title" className="dialog-title-row">
            <FiAlertTriangle aria-hidden="true" />
            <span>Remove inventory item?</span>
        </DialogTitle>
        <DialogContent>
            <p className="dialog-description">
                <strong>{item?.name}</strong> will be removed from this demo inventory. This action cannot be undone.
            </p>
        </DialogContent>
        <DialogActions className="dialog-actions">
            <Button onClick={onClose}>Cancel</Button>
            <Button onClick={onConfirm} color="error" variant="contained">
                Remove item
            </Button>
        </DialogActions>
    </Dialog>
);

export default ConfirmDeleteDialog;
