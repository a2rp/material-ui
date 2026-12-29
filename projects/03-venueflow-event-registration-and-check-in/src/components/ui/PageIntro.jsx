// PageIntro.jsx
// Use: Show a consistent breadcrumb, icon, title, description, and optional page action.
import { Box, Breadcrumbs, Typography } from "@mui/material";

const PageIntro = ({ title, description, icon: Icon, action, eyebrow }) => (
    <Box component="section" className="page-intro" aria-labelledby="page-title">
        {/* Breadcrumbs show which VenueFlow area is open without adding another route. */}
        <Breadcrumbs aria-label="Page location" className="page-breadcrumbs">
            <Typography component="span">VenueFlow</Typography>
            <Typography component="span" color="text.primary">{title}</Typography>
        </Breadcrumbs>
        <Box className="page-intro-main">
            <Box className="page-intro-copy">
                <Typography className="page-eyebrow">{eyebrow}</Typography>
                <Box className="page-title-row">
                    <Box className="page-title-icon" aria-hidden="true"><Icon /></Box>
                    <Typography id="page-title" component="h1" variant="h4">{title}</Typography>
                </Box>
                <Typography className="page-description">{description}</Typography>
            </Box>
            {action && <Box className="page-intro-action">{action}</Box>}
        </Box>
    </Box>
);

export default PageIntro;
