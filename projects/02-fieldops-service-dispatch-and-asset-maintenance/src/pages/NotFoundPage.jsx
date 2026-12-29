/* NotFoundPage.jsx - Gives an invalid URL a clear way back to the FieldOps overview. */
import { Box, Button, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const NotFoundPage = () => <Box className="not-found"><Typography variant="h1">404</Typography><Typography variant="h5">This workspace page could not be found.</Typography><Button component={NavLink} to="/" startIcon={<FiArrowLeft />}>Back to overview</Button></Box>;

export default NotFoundPage;
