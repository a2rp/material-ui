// StatusChip.jsx - Gives appointment states consistent text and color in tables and lists.
import { Chip } from "@mui/material";

function StatusChip({ status }) {
    const color = status === "Completed" ? "success" : status === "Checked in" ? "info" : status === "Cancelled" ? "default" : "warning";
    return <Chip className={`status-chip status-${status.toLowerCase().replaceAll(" ", "-")}`} label={status} size="small" color={color} variant="outlined" />;
}

export default StatusChip;
