// PageIntro.jsx - Gives each route the same clear icon, heading, description, and action row.
import { Box, Typography } from "@mui/material";

function PageIntro({ icon: Icon, eyebrow, title, description, action }) {
    return (
        <Box className="page-intro">
            <Box className="page-intro-copy">
                {eyebrow && <Typography className="eyebrow">{eyebrow}</Typography>}
                <Box className="heading-line">
                    {Icon && <Icon className="heading-icon" aria-hidden="true" />}
                    <Typography component="h1" variant="h1">{title}</Typography>
                </Box>
                <Typography className="page-description">{description}</Typography>
            </Box>
            {action && <Box className="page-intro-action">{action}</Box>}
        </Box>
    );
}

export default PageIntro;
