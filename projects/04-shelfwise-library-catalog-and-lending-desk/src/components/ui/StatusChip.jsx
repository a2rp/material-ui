// File: StatusChip.jsx
// Purpose: Use the same compact status language for book availability and loans.

import { Chip } from "@mui/material";

const StatusChip = ({ label, tone = "available" }) => (
    <Chip className={`status-chip status-chip--${tone}`} size="small" label={label} />
);

export default StatusChip;
