// theme.js: Builds the shared MUI theme from the workbench's editable tokens.
import { createTheme } from "@mui/material/styles";

export const createAppTheme = (settings) =>
    createTheme({
        cssVariables: true,
        palette: {
            mode: "light",
            primary: {
                main: settings.primary,
            },
            secondary: {
                main: "#a85c3c",
            },
            success: {
                main: "#2e7d62",
            },
            background: {
                default: "#f4f6f8",
                paper: "#ffffff",
            },
        },
        typography: {
            fontFamily: '"Inter", "Segoe UI", sans-serif',
            fontSize: 16,
            h1: {
                fontSize: "2rem",
                fontWeight: 650,
                letterSpacing: "-0.04em",
            },
            h2: {
                fontSize: "1.5rem",
                fontWeight: 620,
                letterSpacing: "-0.025em",
            },
            h3: {
                fontSize: "1.125rem",
                fontWeight: 620,
            },
            body2: {
                fontSize: "0.875rem",
                lineHeight: 1.55,
            },
            caption: {
                fontSize: "0.75rem",
                lineHeight: 1.5,
            },
        },
        spacing: settings.spacing,
        shape: {
            borderRadius: settings.radius,
        },
        components: {
            MuiButton: {
                defaultProps: {
                    disableElevation: true,
                },
                styleOverrides: {
                    root: {
                        textTransform: "none",
                        fontWeight: 600,
                    },
                },
                variants: [
                    {
                        props: {
                            variant: "contained",
                            color: "secondary",
                        },
                        style: {
                            boxShadow: "none",
                        },
                    },
                ],
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        backgroundImage: "none",
                    },
                },
            },
        },
    });
