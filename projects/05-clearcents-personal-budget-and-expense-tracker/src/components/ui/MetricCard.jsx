// File: MetricCard.jsx
// Purpose: Show one important monthly total with its label and small context.

import { Box, Paper, Typography } from "@mui/material";

const MetricCard = ({ icon: Icon, label, value, note, tone = "green" }) => (
    <Paper className={`metric-card metric-card--${tone}`} elevation={0}>
        <Box className="metric-card__icon"><Icon aria-hidden="true" /></Box>
        <Box className="metric-card__copy">
            <Typography className="metric-card__label">{label}</Typography>
            <Typography className="metric-card__value">{value}</Typography>
            <Typography className="metric-card__note">{note}</Typography>
        </Box>
    </Paper>
);

export default MetricCard;
