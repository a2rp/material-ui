// ContentPanel.jsx: Creates a bordered content surface with responsive inner padding.
import { Card, CardContent } from "@mui/material";

const ContentPanel = ({ children, sx, contentSx, ...props }) => (
    <Card variant="outlined" sx={sx} {...props}>
        <CardContent sx={{ p: { xs: 2, sm: 3 }, "&:last-child": { pb: { xs: 2, sm: 3 } }, ...contentSx }}>
            {children}
        </CardContent>
    </Card>
);

export default ContentPanel;
