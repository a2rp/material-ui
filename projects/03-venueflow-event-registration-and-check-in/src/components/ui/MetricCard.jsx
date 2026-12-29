// MetricCard.jsx
// Use: Display one event-desk count with an icon and short explanation.
import { Box, Paper, Typography } from "@mui/material";

const MetricCard = ({ label, value, note, icon: Icon, tone = "violet" }) => (
    <Paper className="metric-card" variant="outlined">
        <Box className={`metric-icon metric-icon-${tone}`} aria-hidden="true"><Icon /></Box>
        <Box className="metric-copy">
            <Typography className="metric-label">{label}</Typography>
            <Typography component="p" className="metric-value">{value}</Typography>
            <Typography className="metric-note">{note}</Typography>
        </Box>
    </Paper>
);

export default MetricCard;
