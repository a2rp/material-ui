// File: RestockDialog.jsx
// Purpose: Add a positive quantity to an existing inventory record.

import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import { FiPlusCircle } from "react-icons/fi";

const RestockDialog = ({ item, onClose, onRestock }) => {
    const [quantity, setQuantity] = useState("1");

    const handleSubmit = (event) => {
        event.preventDefault();
        onRestock(Number(quantity));
    };

    return (
        <Dialog
            open={Boolean(item)}
            onClose={onClose}
            disableScrollLock
            transitionDuration={0}
            fullWidth
            maxWidth="xs"
            aria-labelledby="restock-dialog-title"
        >
            <form onSubmit={handleSubmit}>
                <DialogTitle id="restock-dialog-title" className="dialog-title-row">
                    <FiPlusCircle aria-hidden="true" />
                    <span>Restock item</span>
                </DialogTitle>
                <DialogContent className="dialog-fields">
                    <p className="dialog-description">
                        Add units to <strong>{item?.name}</strong>. Current stock is {item?.quantity}.
                    </p>
                    <TextField
                        autoFocus
                        fullWidth
                        required
                        type="number"
                        label="Units received"
                        value={quantity}
                        onChange={(event) => setQuantity(event.target.value)}
                        slotProps={{ htmlInput: { min: 1, step: 1 } }}
                    />
                </DialogContent>
                <DialogActions className="dialog-actions">
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained" disabled={Number(quantity) < 1}>
                        Add stock
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default RestockDialog;
