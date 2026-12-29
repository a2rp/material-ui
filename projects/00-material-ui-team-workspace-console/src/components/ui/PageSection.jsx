// PageSection.jsx: Wraps route content in a section with consistent vertical spacing.
import { Stack } from "@mui/material";

const PageSection = ({ children, sx, ...props }) => (
    <Stack component="section" spacing={3} sx={sx} {...props}>
        {children}
    </Stack>
);

export default PageSection;
