// File: NotFoundPage.jsx
// Use: Help visitors recover from a URL that does not match an app route.
// Work: Explains the missing page and links back to the workspace overview.
import { Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { LuArrowLeft, LuCircleHelp } from "react-icons/lu";

import ActionButton from "../components/ui/ActionButton";
import BodyText from "../components/ui/BodyText";
import IconHeading from "../components/ui/IconHeading";
import PageSection from "../components/ui/PageSection";

// This page appears when the URL does not match any route configured in the app.
const NotFoundPage = () => (
    <PageSection spacing={2} alignItems="flex-start">
        <Typography variant="overline" color="primary.main" fontWeight={700}>
            404
        </Typography>
        <IconHeading icon={LuCircleHelp} variant="h4" component="h1" fontWeight={700} iconSize={25}>
            Page not found
        </IconHeading>
        <BodyText variant="body1">
            This workspace page does not exist or may have moved.
        </BodyText>
        <ActionButton component={NavLink} to="/overview" className="nav-link-tooltip" data-title="Go to overview" variant="contained" icon={LuArrowLeft}>
            Go to overview
        </ActionButton>
    </PageSection>
);

export default NotFoundPage;
