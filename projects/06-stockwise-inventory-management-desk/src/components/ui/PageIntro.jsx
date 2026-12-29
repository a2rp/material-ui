// File: PageIntro.jsx
// Purpose: Keep page labels, icons, headings, descriptions, and optional actions aligned.

import { Box, Typography } from "@mui/material";

const PageIntro = ({ eyebrow, title, description, icon: Icon, action }) => (
    <Box className="page-intro">
        <Box className="page-intro__copy">
            <Typography className="eyebrow">{eyebrow}</Typography>
            <Box className="page-intro__title-row">
                {Icon && <Icon className="page-intro__icon" aria-hidden="true" />}
                <Typography component="h1" className="page-intro__title">
                    {title}
                </Typography>
            </Box>
            <Typography className="page-intro__description">{description}</Typography>
        </Box>
        {action && <Box className="page-intro__action">{action}</Box>}
    </Box>
);

export default PageIntro;
