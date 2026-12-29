// PageIntro.jsx: Gives each route a consistent heading, icon, and short purpose.
import { Box, Typography } from "@mui/material";

const PageIntro = ({ eyebrow, title, description, icon: Icon, action }) => (
    <div className="page-intro">
        <div className="page-intro-copy">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <div className="page-title-line">
                {Icon ? (
                    <Box className="page-title-icon" aria-hidden="true">
                        <Icon />
                    </Box>
                ) : null}
                <Typography component="h1" variant="h1">
                    {title}
                </Typography>
            </div>
            {description ? (
                <Typography className="page-description" color="text.secondary">
                    {description}
                </Typography>
            ) : null}
        </div>
        {action ? <div className="page-intro-action">{action}</div> : null}
    </div>
);

export default PageIntro;
