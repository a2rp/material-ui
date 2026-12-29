// src/theme.js defines the small, shared Frameboard visual system.
import { createTheme } from "@mui/material/styles";

export const frameboardTheme = createTheme({
    palette: {
        primary: { main: "#5d56c8", dark: "#413b9f", light: "#eeedff" },
        secondary: { main: "#d36e4c" },
        success: { main: "#28836a" },
        warning: { main: "#ad741f" },
        background: { default: "#f6f6f8", paper: "#ffffff" },
        text: { primary: "#222335", secondary: "#727287" },
        divider: "#e8e8ee",
    },
    typography: {
        fontFamily: 'Inter, "Segoe UI", Arial, sans-serif',
        fontSize: 16,
        h1: { fontSize: "2rem", fontWeight: 650, letterSpacing: "-0.04em" },
        h2: { fontSize: "1.35rem", fontWeight: 650, letterSpacing: "-0.025em" },
        h3: { fontSize: "1.05rem", fontWeight: 650 },
        button: { fontSize: "0.875rem", fontWeight: 600, textTransform: "none" },
    },
    shape: { borderRadius: 12 },
    spacing: 8,
    breakpoints: {
        values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
    },
    zIndex: { drawer: 1200, modal: 1300, snackbar: 1400, tooltip: 1500 },
    transitions: { duration: { shortest: 150, standard: 220 } },
    components: {
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: { root: { borderRadius: 9, minHeight: 40 } },
            variants: [
                {
                    props: { variant: "outlined", color: "primary" },
                    style: { borderColor: "#d9d7f4", backgroundColor: "#fff" },
                },
            ],
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    border: "1px solid #e8e8ee",
                    boxShadow: "0 2px 12px rgba(31, 31, 56, 0.035)",
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: { root: { borderRadius: 9, backgroundColor: "#fff" } },
        },
        MuiTooltip: { styleOverrides: { tooltip: { fontSize: 12 } } },
    },
});
