// BodyText.jsx: Displays paragraphs and supporting text with shared typography defaults.
import { Typography } from "@mui/material";

const BodyText = ({ children, variant = "body2", color = "text.secondary", component = "p", sx, ...props }) => (
    <Typography variant={variant} color={color} component={component} sx={sx} {...props}>
        {children}
    </Typography>
);

export default BodyText;
