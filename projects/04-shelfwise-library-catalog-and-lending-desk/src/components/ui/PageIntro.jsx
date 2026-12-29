// File: PageIntro.jsx
// Purpose: Show a consistent icon, title, and short explanation at the top of each page.

import { Box, Typography } from "@mui/material";

const PageIntro = ({ icon: Icon, eyebrow, title, description, action }) => (
    <Box className="page-intro">
        <Box className="page-intro__copy">
            {eyebrow && <Typography className="eyebrow">{eyebrow}</Typography>}
            <Typography component="h1" className="page-title">
                {Icon && <Icon aria-hidden="true" />}
                <span>{title}</span>
            </Typography>
            {description && <Typography className="page-description">{description}</Typography>}
        </Box>
        {action && <Box className="page-intro__action">{action}</Box>}
    </Box>
);

export default PageIntro;
