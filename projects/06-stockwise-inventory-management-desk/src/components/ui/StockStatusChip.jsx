// File: StockStatusChip.jsx
// Purpose: Display the same readable status label and color on every inventory view.

import { Chip } from "@mui/material";

import { getStockStatus } from "../../utils/inventoryHelpers.js";

const StockStatusChip = ({ item }) => {
    const { key: statusKey, label } = getStockStatus(item);

    return (
        <Chip
            className={`stock-status stock-status--${statusKey}`}
            label={label}
            size="small"
            variant="outlined"
        />
    );
};

export default StockStatusChip;
