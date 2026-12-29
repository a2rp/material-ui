// File: InventoryItemDialog.jsx
// Purpose: Add a new catalog record or edit an existing item's stock details.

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
import { FiPackage } from "react-icons/fi";

import { inventoryCategories } from "../../config.js";

const emptyForm = {
    name: "",
    sku: "",
    category: inventoryCategories[0],
    quantity: "",
    reorderPoint: "",
    unitCost: "",
    location: "",
};

const InventoryItemDialog = ({ open, item, onClose, onSave }) => {
    const [form, setForm] = useState(() => item
        ? {
            name: item.name,
            sku: item.sku,
            category: item.category,
            quantity: String(item.quantity),
            reorderPoint: String(item.reorderPoint),
            unitCost: String(item.unitCost),
            location: item.location,
        }
        : emptyForm);

    const updateField = (event) => {
        const { name, value } = event.target;
        setForm((currentForm) => ({ ...currentForm, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSave({
            ...form,
            quantity: Number(form.quantity),
            reorderPoint: Number(form.reorderPoint),
            unitCost: Number(form.unitCost),
        });
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            disableScrollLock
            transitionDuration={0}
            fullWidth
            maxWidth="sm"
            aria-labelledby="inventory-item-dialog-title"
        >
            <form onSubmit={handleSubmit}>
                <DialogTitle id="inventory-item-dialog-title" className="dialog-title-row">
                    <FiPackage aria-hidden="true" />
                    <span>{item ? "Edit inventory item" : "Add inventory item"}</span>
                </DialogTitle>
                <DialogContent className="dialog-fields">
                    <TextField
                        autoFocus
                        fullWidth
                        required
                        label="Item name"
                        name="name"
                        value={form.name}
                        onChange={updateField}
                    />
                    <BoxFields>
                        <TextField
                            fullWidth
                            required
                            label="SKU"
                            name="sku"
                            value={form.sku}
                            onChange={updateField}
                        />
                        <TextField
                            select
                            fullWidth
                            label="Category"
                            name="category"
                            value={form.category}
                            onChange={updateField}
                            slotProps={{
                                select: { MenuProps: { disableScrollLock: true } },
                            }}
                        >
                            {inventoryCategories.map((category) => (
                                <MenuItem key={category} value={category}>
                                    {category}
                                </MenuItem>
                            ))}
                        </TextField>
                    </BoxFields>
                    <BoxFields>
                        <TextField
                            fullWidth
                            required
                            type="number"
                            label="Quantity on hand"
                            name="quantity"
                            value={form.quantity}
                            onChange={updateField}
                            slotProps={{ htmlInput: { min: 0, step: 1 } }}
                        />
                        <TextField
                            fullWidth
                            required
                            type="number"
                            label="Reorder point"
                            name="reorderPoint"
                            value={form.reorderPoint}
                            onChange={updateField}
                            slotProps={{ htmlInput: { min: 0, step: 1 } }}
                        />
                    </BoxFields>
                    <BoxFields>
                        <TextField
                            fullWidth
                            required
                            type="number"
                            label="Unit cost (₹)"
                            name="unitCost"
                            value={form.unitCost}
                            onChange={updateField}
                            slotProps={{ htmlInput: { min: 0, step: 1 } }}
                        />
                        <TextField
                            fullWidth
                            label="Storage location"
                            name="location"
                            value={form.location}
                            onChange={updateField}
                        />
                    </BoxFields>
                </DialogContent>
                <DialogActions className="dialog-actions">
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained">
                        {item ? "Save changes" : "Add item"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

const BoxFields = ({ children }) => <div className="dialog-fields__row">{children}</div>;

export default InventoryItemDialog;
