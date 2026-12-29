/* PageIntro.jsx - Keeps each workflow's eyebrow, icon, title, and explanation aligned consistently. */
import { Box, Stack, Typography } from "@mui/material";

const PageIntro = ({ eyebrow, title, description, icon: Icon, action }) => (
    <Box className="page-intro">
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between", alignItems: { xs: "stretch", sm: "flex-end" } }}>
            <Box>
                <Typography className="eyebrow">{eyebrow}</Typography>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }} className="page-title-row">
                    {Icon && <Icon aria-hidden="true" />}
                    <Typography component="h1" variant="h4">{title}</Typography>
                </Stack>
                <Typography className="page-description">{description}</Typography>
            </Box>
            {action}
        </Stack>
    </Box>
);

export default PageIntro;
