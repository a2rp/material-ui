// ContentPanel.jsx
// Use: Put a related group of page content inside the same calm surface.
import { Paper } from "@mui/material";

const ContentPanel = ({ children, className = "", id }) => (
    <Paper id={id} className={`content-panel ${className}`.trim()} variant="outlined">
        {children}
    </Paper>
);

export default ContentPanel;
