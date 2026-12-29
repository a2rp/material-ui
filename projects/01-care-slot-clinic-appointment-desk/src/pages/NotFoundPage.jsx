// NotFoundPage.jsx - Helps a visitor return to a valid CareSlot page after an unknown URL.
import { Box, Button, Typography } from "@mui/material";
import { TbArrowLeft, TbAlertCircle } from "react-icons/tb";
import { useNavigate } from "react-router-dom";

function NotFoundPage() {
    const navigate = useNavigate();
    return <Box className="not-found"><TbAlertCircle aria-hidden="true" /><Typography component="h1">This page is not in the clinic workspace.</Typography><Typography>The address may have changed or may not be available.</Typography><Button variant="contained" startIcon={<TbArrowLeft />} onClick={() => navigate("/")}>Back to overview</Button></Box>;
}

export default NotFoundPage;
