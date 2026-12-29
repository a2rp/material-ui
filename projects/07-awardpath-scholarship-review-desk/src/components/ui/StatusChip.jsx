// File: StatusChip.jsx
// Purpose: Render consistent status labels for applications and review recommendations.

import { Chip } from "@mui/material";

const statusColors = {
    Pending: "warning",
    "In review": "info",
    Shortlisted: "success",
    Awarded: "success",
    Declined: "default",
};

const StatusChip = ({ status }) => (
    <Chip
        className={`status-chip status-chip--${status.toLowerCase().replaceAll(" ", "-")}`}
        label={status}
        size="small"
        color={statusColors[status] || "default"}
        variant="outlined"
    />
);

export default StatusChip;
