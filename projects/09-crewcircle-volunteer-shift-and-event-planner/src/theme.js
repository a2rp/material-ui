/* theme.js - Defines CrewCircle's small, reusable Material UI theme. */
import { createTheme } from "@mui/material/styles";

// A theme keeps the main brand color and default typography consistent across routes.
export const appTheme = createTheme({
    palette: {
        primary: {
            main: "#28775d",
            dark: "#1d5b47",
            light: "#e8f3ee",
        },
        secondary: {
            main: "#6658d3",
        },
        background: {
            default: "#f5f7f5",
            paper: "#ffffff",
        },
        text: {
            primary: "#1d2b25",
            secondary: "#64736b",
        },
        success: {
            main: "#27805e",
        },
        warning: {
            main: "#b4772e",
        },
    },
    shape: {
        borderRadius: 12,
    },
    typography: {
        fontFamily: "Inter, Roboto, Arial, sans-serif",
        fontSize: 16,
        h1: {
            fontSize: "2rem",
            fontWeight: 650,
            letterSpacing: "-0.035em",
        },
        h2: {
            fontSize: "1.35rem",
            fontWeight: 650,
            letterSpacing: "-0.02em",
        },
        button: {
            fontWeight: 600,
            textTransform: "none",
        },
    },
    components: {
        MuiButton: {
            defaultProps: {
                disableElevation: true,
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    border: "1px solid #e3e9e5",
                    boxShadow: "0 2px 10px rgba(30, 56, 43, 0.035)",
                },
            },
        },
    },
});
