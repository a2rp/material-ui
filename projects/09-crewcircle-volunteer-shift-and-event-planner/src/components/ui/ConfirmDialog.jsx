/* ConfirmDialog.jsx - Confirms a destructive event, shift, or volunteer removal. */
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";

const ConfirmDialog = ({
    open,
    title,
    description,
    confirmLabel = "Remove",
    onCancel,
    onConfirm,
}) => (
    <Dialog
        open={open}
        onClose={onCancel}
        disableScrollLock
        transitionDuration={0}
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
        maxWidth="xs"
        fullWidth
    >
        <DialogTitle id="confirm-dialog-title">{title}</DialogTitle>
        <DialogContent>
            <Typography id="confirm-dialog-description" color="text.secondary">
                {description}
            </Typography>
        </DialogContent>
        <DialogActions>
            <Button onClick={onCancel}>Keep it</Button>
            <Button color="error" variant="contained" onClick={onConfirm}>
                {confirmLabel}
            </Button>
        </DialogActions>
    </Dialog>
);

export default ConfirmDialog;
