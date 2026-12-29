// MetricCard.jsx - Presents one clinic metric with its icon and a short contextual note.
import { Box, Paper, Typography } from "@mui/material";

function MetricCard({ label, value, note, icon: Icon, tone = "violet" }) {
    return (
        <Paper className="metric-card" elevation={0}>
            <Box className={`metric-icon metric-icon-${tone}`}><Icon aria-hidden="true" /></Box>
            <Box className="metric-copy">
                <Typography className="metric-label">{label}</Typography>
                <Typography className="metric-value">{value}</Typography>
                <Typography className="metric-note">{note}</Typography>
            </Box>
        </Paper>
    );
}

export default MetricCard;
