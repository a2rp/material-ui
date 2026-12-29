// File: EmptyState.jsx
// Purpose: Explain an empty search or filtered list and offer a clear next action.

import { Box, Button, Typography } from "@mui/material";

const EmptyState = ({ icon: Icon, title, description, actionLabel, onAction }) => (
    <Box className="empty-state">
        {Icon && <Icon className="empty-state__icon" aria-hidden="true" />}
        <Typography component="h2" variant="h6">
            {title}
        </Typography>
        <Typography color="text.secondary">{description}</Typography>
        {actionLabel && onAction && <Button onClick={onAction}>{actionLabel}</Button>}
    </Box>
);

export default EmptyState;
