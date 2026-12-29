// File: InventoryPage.jsx
// Purpose: Search and filter catalog items, edit records, receive stock, and confirm removals.

import { useMemo, useState } from "react";
import {
    Alert,
    Button,
    IconButton,
    MenuItem,
    Paper,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import { useSearchParams } from "react-router-dom";
import { FiEdit2, FiPackage, FiPlus, FiPlusCircle, FiTrash2 } from "react-icons/fi";

import ConfirmDeleteDialog from "../components/app/ConfirmDeleteDialog.jsx";
import InventoryItemDialog from "../components/app/InventoryItemDialog.jsx";
import RestockDialog from "../components/app/RestockDialog.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StockStatusChip from "../components/ui/StockStatusChip.jsx";
import { inventoryCategories } from "../config.js";
import { formatCurrency, getStockStatus } from "../utils/inventoryHelpers.js";

const statusOptions = [
    { label: "All statuses", value: "all" },
    { label: "In stock", value: "in-stock" },
    { label: "Low stock", value: "low" },
    { label: "Out of stock", value: "out" },
];

const InventoryPage = ({ inventory }) => {
    const { items, addItem, updateItem, restockItem, removeItem } = inventory;
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState("all");
    const [itemDialogOpen, setItemDialogOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [restockingItem, setRestockingItem] = useState(null);
    const [deletingItem, setDeletingItem] = useState(null);
    const [notice, setNotice] = useState("");
    const statusFilter = statusOptions.some(({ value }) => value === searchParams.get("status"))
        ? searchParams.get("status")
        : "all";

    const filteredItems = useMemo(() => {
        const normalizedSearch = searchText.trim().toLowerCase();

        return items.filter((item) => {
            const matchesSearch = !normalizedSearch
                || [item.name, item.sku, item.category, item.location]
                    .some((value) => value.toLowerCase().includes(normalizedSearch));
            const matchesStatus = statusFilter === "all"
                || getStockStatus(item).key === statusFilter;
            const matchesCategory = category === "all" || item.category === category;

            return matchesSearch && matchesStatus && matchesCategory;
        });
    }, [items, searchText, statusFilter, category]);

    const handleStatusChange = (event) => {
        const nextParams = new URLSearchParams(searchParams);
        const nextStatus = event.target.value;

        if (nextStatus === "all") {
            nextParams.delete("status");
        } else {
            nextParams.set("status", nextStatus);
        }

        setSearchParams(nextParams, { replace: true });
    };

    const handleOpenAdd = () => {
        setEditingItem(null);
        setItemDialogOpen(true);
    };

    const handleSaveItem = (formValues) => {
        if (editingItem) {
            updateItem(editingItem.id, formValues);
            setNotice(`${formValues.name} was updated.`);
        } else {
            addItem(formValues);
            setNotice(`${formValues.name} was added to inventory.`);
        }

        setItemDialogOpen(false);
        setEditingItem(null);
    };

    const handleRestock = (quantity) => {
        restockItem(restockingItem.id, quantity);
        setNotice(`${restockingItem.name} received ${quantity} ${quantity === 1 ? "unit" : "units"}.`);
        setRestockingItem(null);
    };

    const handleConfirmDelete = () => {
        setNotice(`${deletingItem.name} was removed from inventory.`);
        removeItem(deletingItem.id);
        setDeletingItem(null);
    };

    const handleClearFilters = () => {
        setSearchText("");
        setCategory("all");
        setSearchParams({}, { replace: true });
    };

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="Catalog management"
                title="Inventory"
                description="Keep product details, stock counts, reorder points, and storage locations together."
                icon={FiPackage}
                action={(
                    <Button variant="contained" startIcon={<FiPlus />} onClick={handleOpenAdd}>
                        Add item
                    </Button>
                )}
            />

            <Paper className="inventory-card">
                <div className="inventory-toolbar">
                    <TextField
                        type="search"
                        label="Search inventory"
                        placeholder="Search name, SKU, or location"
                        value={searchText}
                        onChange={(event) => setSearchText(event.target.value)}
                        className="inventory-search"
                        slotProps={{ input: { startAdornment: <FiPackage aria-hidden="true" /> } }}
                    />
                    <TextField
                        select
                        label="Status"
                        value={statusFilter}
                        onChange={handleStatusChange}
                        className="inventory-filter"
                        slotProps={{
                            select: { MenuProps: { disableScrollLock: true } },
                        }}
                    >
                        {statusOptions.map(({ label, value }) => (
                            <MenuItem key={value} value={value}>{label}</MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        select
                        label="Category"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        className="inventory-filter inventory-filter--category"
                        slotProps={{
                            select: { MenuProps: { disableScrollLock: true } },
                        }}
                    >
                        <MenuItem value="all">All categories</MenuItem>
                        {inventoryCategories.map((itemCategory) => (
                            <MenuItem key={itemCategory} value={itemCategory}>
                                {itemCategory}
                            </MenuItem>
                        ))}
                    </TextField>
                </div>

                <div className="inventory-result-line">
                    <Typography>
                        Showing <strong>{filteredItems.length}</strong> of {items.length} items
                        {statusFilter === "low" && <span> · Items that need attention</span>}
                    </Typography>
                    {(searchText || category !== "all" || statusFilter !== "all") && (
                        <Button size="small" onClick={handleClearFilters}>Clear filters</Button>
                    )}
                </div>

                {filteredItems.length > 0 ? (
                    <TableContainer component="div" className="inventory-table-wrap">
                        <Table aria-label="Inventory items" className="inventory-table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Item</TableCell>
                                    <TableCell>SKU</TableCell>
                                    <TableCell>Category</TableCell>
                                    <TableCell align="right">On hand</TableCell>
                                    <TableCell align="right">Reorder at</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell align="right">Unit cost</TableCell>
                                    <TableCell align="right">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredItems.map((item) => (
                                    <TableRow key={item.id} hover>
                                        <TableCell>
                                            <div className="inventory-item-cell">
                                                <strong>{item.name}</strong>
                                                <span>{item.location}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="sku-cell">{item.sku}</TableCell>
                                        <TableCell>{item.category}</TableCell>
                                        <TableCell align="right" className="quantity-cell">
                                            {item.quantity} <span>units</span>
                                        </TableCell>
                                        <TableCell align="right">{item.reorderPoint}</TableCell>
                                        <TableCell><StockStatusChip item={item} /></TableCell>
                                        <TableCell align="right">{formatCurrency(item.unitCost)}</TableCell>
                                        <TableCell align="right">
                                            <div className="table-actions">
                                                <IconButton
                                                    aria-label={`Restock ${item.name}`}
                                                    data-title="Restock"
                                                    onClick={() => setRestockingItem(item)}
                                                >
                                                    <FiPlusCircle aria-hidden="true" />
                                                </IconButton>
                                                <IconButton
                                                    aria-label={`Edit ${item.name}`}
                                                    data-title="Edit item"
                                                    onClick={() => {
                                                        setEditingItem(item);
                                                        setItemDialogOpen(true);
                                                    }}
                                                >
                                                    <FiEdit2 aria-hidden="true" />
                                                </IconButton>
                                                <IconButton
                                                    aria-label={`Remove ${item.name}`}
                                                    data-title="Remove item"
                                                    className="table-actions__delete"
                                                    onClick={() => setDeletingItem(item)}
                                                >
                                                    <FiTrash2 aria-hidden="true" />
                                                </IconButton>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                ) : (
                    <div className="empty-state inventory-empty-state">
                        <FiPackage aria-hidden="true" />
                        <strong>No inventory items match those filters</strong>
                        <span>Try another search or clear the filters.</span>
                        <Button onClick={handleClearFilters}>Clear filters</Button>
                    </div>
                )}
                <div className="inventory-card__footer">
                    <span>Inventory changes are kept for this browser session.</span>
                    <span>{items.length} total {items.length === 1 ? "item" : "items"}</span>
                </div>
            </Paper>

            <InventoryItemDialog
                key={`${itemDialogOpen ? "open" : "closed"}-${editingItem?.id || "new"}`}
                open={itemDialogOpen}
                item={editingItem}
                onClose={() => {
                    setItemDialogOpen(false);
                    setEditingItem(null);
                }}
                onSave={handleSaveItem}
            />
            <RestockDialog
                key={restockingItem?.id || "closed"}
                item={restockingItem}
                onClose={() => setRestockingItem(null)}
                onRestock={handleRestock}
            />
            <ConfirmDeleteDialog
                item={deletingItem}
                onClose={() => setDeletingItem(null)}
                onConfirm={handleConfirmDelete}
            />
            <Snackbar
                open={Boolean(notice)}
                autoHideDuration={3600}
                onClose={() => setNotice("")}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert severity="success" variant="filled" onClose={() => setNotice("")}>
                    {notice}
                </Alert>
            </Snackbar>
        </div>
    );
};

export default InventoryPage;
