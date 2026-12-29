// File: BudgetDialog.jsx
// Purpose: Change the monthly spending limit for one budget category.

import { useState } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import { FiCheck, FiX } from "react-icons/fi";

const BudgetDialog = ({ budget, open, onClose, onSave }) => {
    const [monthlyLimit, setMonthlyLimit] = useState(() => String(budget?.monthlyLimit ?? ""));

    const handleSubmit = (event) => {
        event.preventDefault();
        onSave(budget.category, Number(monthlyLimit));
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="xs"
            disableScrollLock
            transitionDuration={0}
            aria-labelledby="budget-dialog-title"
        >
            <Box component="form" onSubmit={handleSubmit}>
                <DialogTitle id="budget-dialog-title">Edit {budget?.category} budget</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        required
                        type="number"
                        label="Monthly limit (INR)"
                        value={monthlyLimit}
                        onChange={(event) => setMonthlyLimit(event.target.value)}
                        inputProps={{ min: 0, step: 100 }}
                        fullWidth
                        sx={{ mt: 1 }}
                    />
                </DialogContent>
                <DialogActions className="dialog-actions">
                    <Button onClick={onClose} startIcon={<FiX aria-hidden="true" />}>Cancel</Button>
                    <Button type="submit" variant="contained" startIcon={<FiCheck aria-hidden="true" />}>
                        Save budget
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
};

export default BudgetDialog;
