// src/components/ui/MetricCard.jsx displays one small workspace metric.
import { Card, CardContent, Typography } from "@mui/material";

const MetricCard = ({ label, value, detail, icon: Icon, tone = "violet" }) => (
    <Card className="metric-card">
        <CardContent>
            <span className={`metric-icon tone-${tone}`}>
                <Icon aria-hidden="true" />
            </span>
            <div className="metric-copy">
                <Typography component="div" className="metric-label">
                    {label}
                </Typography>
                <Typography component="div" className="metric-value">
                    {value}
                </Typography>
                <Typography component="div" className="metric-detail">
                    {detail}
                </Typography>
            </div>
        </CardContent>
    </Card>
);

export default MetricCard;
