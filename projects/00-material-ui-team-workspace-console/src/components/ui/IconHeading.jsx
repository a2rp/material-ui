// IconHeading.jsx: Keeps an optional React Icon and heading text aligned in one row.
import { Box, Typography } from "@mui/material";

const IconHeading = ({
    icon: Icon,
    children,
    endAdornment,
    variant = "h6",
    component = "h2",
    iconSize = 20,
    sx,
    ...props
}) => (
    <Typography
        variant={variant}
        component={component}
        sx={{ display: "flex", alignItems: "center", gap: 1, ...sx }}
        {...props}
    >
        {Icon && (
            <Box
                component="span"
                aria-hidden="true"
                sx={{
                    width: iconSize,
                    height: iconSize,
                    display: "grid",
                    placeItems: "center",
                    flex: `0 0 ${iconSize}px`,
                    lineHeight: 0,
                    color: "primary.main",
                }}
            >
                <Icon size={iconSize} style={{ display: "block" }} />
            </Box>
        )}
        <Box component="span" sx={{ minWidth: 0 }}>{children}</Box>
        {endAdornment && (
            <Box component="span" sx={{ display: "inline-flex", alignItems: "center", flexShrink: 0 }}>
                {endAdornment}
            </Box>
        )}
    </Typography>
);

export default IconHeading;
