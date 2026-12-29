// MetricCard.jsx: Presents a short workbench coverage measure with context.
import { Card, CardContent, Typography } from "@mui/material";

const MetricCard = ({ label, value, detail, icon: Icon, tone = "green" }) => (
    <Card className={`metric-card metric-${tone}`} variant="outlined">
        <CardContent>
            <div className="metric-topline">
                <span className="metric-icon" aria-hidden="true">
                    <Icon />
                </span>
                <Typography variant="body2" color="text.secondary">
                    {label}
                </Typography>
            </div>
            <Typography component="p" className="metric-value">
                {value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
                {detail}
            </Typography>
        </CardContent>
    </Card>
);

export default MetricCard;
