/* PageIntro.jsx - Aligns a route heading, description, and primary action. */
import { Box, Stack, Typography } from "@mui/material";

const PageIntro = ({ eyebrow, title, description, icon: Icon, action }) => (
    <Box className="page-intro">
        <Box>
            {eyebrow && <Typography className="page-eyebrow">{eyebrow}</Typography>}
            <Stack direction="row" spacing={1.25} className="page-title-row">
                {Icon && <Icon className="page-title-icon" aria-hidden="true" />}
                <Typography component="h1" variant="h1">
                    {title}
                </Typography>
            </Stack>
            <Typography className="page-description">{description}</Typography>
        </Box>
        {action && <Box className="page-intro-action">{action}</Box>}
    </Box>
);

export default PageIntro;
