// PageIntro.jsx: Shows a page's section label, main heading, and short description.
import { Stack, Typography } from "@mui/material";

import BodyText from "./BodyText";
import IconHeading from "./IconHeading";

const PageIntro = ({ eyebrow = "WORKSPACE", title, description, icon: Icon }) => (
    <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="overline" color="primary.main" fontWeight={700}>
            {eyebrow}
        </Typography>
        <IconHeading icon={Icon} variant="h4" component="h1" fontWeight={700} iconSize={25} sx={{ gap: 1.25 }}>
            {title}
        </IconHeading>
        <BodyText variant="body1" maxWidth={720}>
            {description}
        </BodyText>
    </Stack>
);

export default PageIntro;
