// src/components/ui/PageIntro.jsx keeps page headings and actions consistent.
import { Box, Breadcrumbs, Typography } from "@mui/material";

const PageIntro = ({ eyebrow, title, description, icon: Icon, action, children }) => (
    <Box className="page-intro">
        <div className="page-intro-copy">
            <Breadcrumbs separator="/" aria-label="breadcrumb" className="breadcrumbs">
                <Typography component="span">Frameboard</Typography>
                <Typography component="span">{eyebrow}</Typography>
            </Breadcrumbs>
            <div className="page-heading-row">
                {Icon && (
                    <span className="page-heading-icon">
                        <Icon aria-hidden="true" />
                    </span>
                )}
                <div>
                    <span className="eyebrow">{eyebrow}</span>
                    <Typography component="h1" variant="h1">
                        {title}
                    </Typography>
                </div>
            </div>
            <Typography className="page-description">{description}</Typography>
            {children}
        </div>
        {action && <div className="page-intro-action">{action}</div>}
    </Box>
);

export default PageIntro;
