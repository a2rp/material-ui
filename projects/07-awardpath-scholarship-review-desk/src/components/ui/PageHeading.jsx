// File: PageHeading.jsx
// Purpose: Keep the eyebrow, icon, title, supporting sentence, and optional action aligned.

import { Box, Typography } from "@mui/material";

const PageHeading = ({ eyebrow, title, description, icon: Icon, action }) => (
    <Box className="page-heading">
        <Box>
            {eyebrow && <Typography className="page-eyebrow">{eyebrow}</Typography>}
            <Box className="page-heading__title-row">
                {Icon && <Icon aria-hidden="true" />}
                <Typography component="h1">{title}</Typography>
            </Box>
            <Typography className="page-heading__description">{description}</Typography>
        </Box>
        {action && <Box className="page-heading__action">{action}</Box>}
    </Box>
);

export default PageHeading;
