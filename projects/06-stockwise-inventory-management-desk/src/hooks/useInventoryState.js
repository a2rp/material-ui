// File: useInventoryState.js
// Purpose: Keep the demo inventory in one shared owner and expose simple stock actions.

import { useMemo, useState } from "react";

import stockItems from "../data/stockItems.js";
import { getInventorySummary } from "../utils/inventoryHelpers.js";

const useInventoryState = () => {
    const [items, setItems] = useState(stockItems);

    // Derived totals always follow the current in-memory inventory list.
    const summary = useMemo(() => getInventorySummary(items), [items]);

    const addItem = (newItem) => {
        setItems((currentItems) => [
            {
                ...newItem,
                id: `item-${crypto.randomUUID()}`,
            },
            ...currentItems,
        ]);
    };

    const updateItem = (itemId, changes) => {
        setItems((currentItems) =>
            currentItems.map((item) =>
                item.id === itemId ? { ...item, ...changes } : item,
            ),
        );
    };

    const restockItem = (itemId, addedQuantity) => {
        setItems((currentItems) =>
            currentItems.map((item) =>
                item.id === itemId
                    ? { ...item, quantity: item.quantity + addedQuantity }
                    : item,
            ),
        );
    };

    const removeItem = (itemId) => {
        setItems((currentItems) =>
            currentItems.filter((item) => item.id !== itemId),
        );
    };

    return { items, summary, addItem, updateItem, restockItem, removeItem };
};

export default useInventoryState;
