// StatusChip.jsx
// Use: Give event and attendee statuses one consistent, readable label.
import { Chip } from "@mui/material";

const StatusChip = ({ label, tone = "default" }) => (
    <Chip className={`status-chip status-chip-${tone}`} label={label} size="small" variant="outlined" />
);

export default StatusChip;
