// File: PageIntro.jsx
// Purpose: Give each page a consistent icon, title, and short explanation.

import { Box, Typography } from "@mui/material";

const PageIntro = ({ eyebrow, title, description, icon: Icon, action }) => (
    <Box className="page-intro">
        <Box className="page-intro__copy">
            <Typography className="page-intro__eyebrow">{eyebrow}</Typography>
            <Box className="page-intro__title-row">
                <Icon aria-hidden="true" />
                <Typography component="h1" variant="h4">{title}</Typography>
            </Box>
            <Typography className="page-intro__description">{description}</Typography>
        </Box>
        {action && <Box className="page-intro__action">{action}</Box>}
    </Box>
);

export default PageIntro;
