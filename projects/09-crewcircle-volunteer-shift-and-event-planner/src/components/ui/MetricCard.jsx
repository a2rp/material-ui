/* MetricCard.jsx - Presents one clear overview metric with its supporting context. */
import { Card, CardContent, Stack, Typography } from "@mui/material";

const MetricCard = ({ icon: Icon, label, value, helper, tone = "green" }) => (
    <Card className="metric-card">
        <CardContent>
            <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "flex-start" }}
            >
                <span className={`metric-icon metric-icon-${tone}`}>
                    <Icon aria-hidden="true" />
                </span>
                <BoxContent label={label} value={value} helper={helper} />
            </Stack>
        </CardContent>
    </Card>
);

const BoxContent = ({ label, value, helper }) => (
    <div className="metric-copy">
        <Typography className="metric-label">{label}</Typography>
        <Typography component="p" className="metric-value">
            {value}
        </Typography>
        <Typography className="metric-helper">{helper}</Typography>
    </div>
);

export default MetricCard;
