// ActionButton.jsx: Wraps MUI Button with consistent optional React Icon placement.
import { Box, Button } from "@mui/material";

const ActionButton = ({ icon: Icon, iconPosition = "start", iconSize = 18, children, sx, ...props }) => {
    const hasChildren = children !== undefined && children !== null && children !== false;
    // Keep the icon in a centered inline box so its SVG baseline cannot shift the label.
    const icon = Icon ? (
        <Box component="span" aria-hidden="true" sx={{ display: "inline-flex", alignItems: "center", flexShrink: 0, lineHeight: 0 }}>
            <Icon size={iconSize} aria-hidden="true" style={{ display: "block" }} />
        </Box>
    ) : null;

    return (
        <Button
            {...props}
            sx={{ display: "inline-flex", flexDirection: "row", alignItems: "center", whiteSpace: "nowrap", gap: Icon && hasChildren ? 1 : 0, ...sx }}
        >
            {iconPosition === "start" && icon}
            {hasChildren && <Box component="span" sx={{ display: "inline-flex", alignItems: "center" }}>{children}</Box>}
            {iconPosition === "end" && icon}
        </Button>
    );
};

export default ActionButton;
