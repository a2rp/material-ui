/* StatusChip.jsx - Gives work-order and equipment statuses a consistent visual label. */
import { Chip } from "@mui/material";

const StatusChip = ({ label }) => {
    const color = label === "Urgent" || label === "Needs parts" ? "error" : label === "In progress" ? "info" : label === "Completed" || label === "Operational" ? "success" : "default";
    return <Chip size="small" label={label} color={color} variant={color === "default" ? "outlined" : "filled"} />;
};

export default StatusChip;
