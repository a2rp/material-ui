// AppImage.jsx: Keeps app images at predictable sizes with a configurable fit mode.
import { Box } from "@mui/material";

const AppImage = ({ alt, src, width = 40, height = 40, fit = "contain", sx, ...props }) => (
    <Box
        component="img"
        src={src}
        alt={alt}
        sx={{ width, height, objectFit: fit, flexShrink: 0, ...sx }}
        {...props}
    />
);

export default AppImage;
