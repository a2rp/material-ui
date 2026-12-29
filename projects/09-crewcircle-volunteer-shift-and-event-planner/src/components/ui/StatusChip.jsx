/* StatusChip.jsx - Gives shift coverage a short, consistent visual status. */
import { Chip } from "@mui/material";

const StatusChip = ({ assigned, capacity }) => {
    const remaining = Math.max(capacity - assigned, 0);
    const label = remaining === 0 ? "Covered" : `${remaining} open`;

    return (
        <Chip
            size="small"
            label={label}
            color={remaining === 0 ? "success" : "warning"}
            variant={remaining === 0 ? "filled" : "outlined"}
        />
    );
};

export default StatusChip;
