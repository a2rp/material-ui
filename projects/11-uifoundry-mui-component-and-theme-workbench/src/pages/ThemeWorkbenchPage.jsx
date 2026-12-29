// ThemeWorkbenchPage.jsx: Lets a person edit theme tokens and inspect their effects.
import { useTheme, styled } from "@mui/material/styles";
import {
    Alert,
    Button,
    Card,
    CardContent,
    Chip,
    Grid,
    Paper,
    Slider,
    Stack,
    Typography,
    useMediaQuery,
} from "@mui/material";
import { FiDroplet, FiSliders } from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";

const primaryChoices = [
    { label: "Forest", value: "#2d6c5b" },
    { label: "Ocean", value: "#315f86" },
    { label: "Plum", value: "#76548f" },
    { label: "Amber", value: "#98662a" },
];

const TokenStatus = styled(Chip)(({ theme }) => ({
    borderColor: theme.palette.primary.main,
    color: theme.palette.primary.main,
    fontWeight: 650,
}));

const ThemeWorkbenchPage = ({ settings, onSettingsChange }) => {
    const theme = useTheme();
    const isWide = useMediaQuery(theme.breakpoints.up("md"));

    const updateSetting = (key, value) => {
        onSettingsChange((current) => ({ ...current, [key]: value }));
    };

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="MUI System and theming"
                title="Theme workbench"
                description="Adjust a few design tokens and see the shared theme update across this page immediately. Changes stay in memory and reset on refresh."
                icon={FiSliders}
            />

            <section className="theme-workspace-grid">
                <Paper className="theme-controls" variant="outlined">
                    <div className="section-heading">
                        <span className="section-icon"><FiDroplet aria-hidden="true" /></span>
                        <div><Typography component="h2" variant="h3">Edit theme tokens</Typography><Typography variant="body2" color="text.secondary">Use the controls to change the shared theme.</Typography></div>
                    </div>

                    <div className="token-control">
                        <div className="token-control-heading"><strong>Primary palette</strong><code>{settings.primary}</code></div>
                        <div className="palette-choices" role="group" aria-label="Primary palette choices">
                            {primaryChoices.map((choice) => (
                                <button
                                    key={choice.value}
                                    className={`palette-choice${settings.primary === choice.value ? " is-selected" : ""}`}
                                    style={{ "--swatch": choice.value }}
                                    type="button"
                                    onClick={() => updateSetting("primary", choice.value)}
                                    aria-label={`${choice.label} primary color`}
                                    aria-pressed={settings.primary === choice.value}
                                >
                                    <span />
                                    {choice.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="token-control">
                        <div className="token-control-heading"><label htmlFor="spacing-slider">Spacing base</label><code>{settings.spacing}px</code></div>
                        <Slider
                            id="spacing-slider"
                            value={settings.spacing}
                            onChange={(_, value) => updateSetting("spacing", value)}
                            min={4}
                            max={12}
                            step={2}
                            aria-label="Theme spacing base"
                        />
                        <Typography variant="caption" color="text.secondary">MUI spacing numbers scale a theme value across padding and gap.</Typography>
                    </div>

                    <div className="token-control">
                        <div className="token-control-heading"><label htmlFor="radius-slider">Corner radius</label><code>{settings.radius}px</code></div>
                        <Slider
                            id="radius-slider"
                            value={settings.radius}
                            onChange={(_, value) => updateSetting("radius", value)}
                            min={4}
                            max={20}
                            step={2}
                            aria-label="Theme corner radius"
                        />
                        <Typography variant="caption" color="text.secondary">Shape tokens can make surfaces feel quieter or more playful.</Typography>
                    </div>
                </Paper>

                <Paper className="theme-live-preview" variant="outlined">
                    <div className="theme-preview-heading">
                        <div><span className="eyebrow">Live preview</span><Typography component="h2" variant="h3">A shared theme in use</Typography></div>
                        <TokenStatus label="Theme updated" size="small" variant="outlined" />
                    </div>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Card variant="outlined" sx={{ p: { xs: 1, sm: 2 }, height: "100%" }}>
                                <CardContent>
                                    <Typography variant="overline" color="primary">Campaign workspace</Typography>
                                    <Typography component="h3" variant="h3" sx={{ mt: 0.5 }}>One theme, consistent surfaces</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>This card uses a responsive <code>sx</code> value, palette tokens, theme typography, and the shared corner radius.</Typography>
                                    <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 2 }}>
                                        <Button variant="contained">Primary action</Button>
                                        <Button variant="outlined" color="secondary">Secondary action</Button>
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Stack spacing={2} sx={{ height: "100%" }}>
                                <Paper variant="outlined" sx={{ p: 2, flex: 1 }}>
                                    <Typography variant="body2" color="text.secondary">Current breakpoint</Typography>
                                    <Typography variant="h3" sx={{ mt: 0.5 }}>{isWide ? "md and above" : "below md"}</Typography>
                                    <Typography variant="caption" color="text.secondary">Read by useMediaQuery(theme.breakpoints.up("md"))</Typography>
                                </Paper>
                                <Alert severity="success">Theme changes reach MUI components without editing each one.</Alert>
                            </Stack>
                        </Grid>
                    </Grid>
                </Paper>
            </section>

            <section className="theme-token-grid" aria-label="Active theme values">
                <ThemeToken label="Palette" value={theme.palette.primary.main} detail="theme.palette.primary.main" />
                <ThemeToken label="Typography" value={`${theme.typography.fontSize}px base`} detail="theme.typography" />
                <ThemeToken label="Spacing" value={`${theme.spacing(1)} per unit`} detail="theme.spacing(1)" />
                <ThemeToken label="Breakpoints" value={theme.breakpoints.up("md")} detail="theme.breakpoints.up('md')" />
                <ThemeToken label="Z-index" value={`modal ${theme.zIndex.modal}`} detail="theme.zIndex" />
                <ThemeToken label="Transitions" value={`${theme.transitions.duration.shortest}ms`} detail="theme.transitions" />
            </section>

            <section className="theme-api-grid">
                <ApiExample
                    title="createTheme and ThemeProvider"
                    description="createTheme fills in the design values. ThemeProvider makes those values available to MUI components below it."
                    code={'const theme = createTheme({ palette: { primary: { main: "#2d6c5b" } } });\n\n<ThemeProvider theme={theme}>\n  <CssBaseline />\n  <App />\n</ThemeProvider>'}
                />
                <ApiExample
                    title="useTheme and sx"
                    description="Read a token in JavaScript only when behavior needs it. Use sx for a one-off themed style in the same place as the component."
                    code={'const theme = useTheme();\nconst isWide = useMediaQuery(theme.breakpoints.up("md"));\n\n<Box sx={{ p: { xs: 1, md: 2 }, color: "primary.main" }}>\n  Responsive content\n</Box>'}
                />
                <ApiExample
                    title="styled and component defaults"
                    description="Use styled for a reusable pattern. Theme component settings can set defaults, variants, and overrides for MUI components."
                    code={'const StatusChip = styled(Chip)(({ theme }) => ({\n  color: theme.palette.primary.main,\n}));\n\ncomponents: { MuiButton: { defaultProps: { disableElevation: true } } }'}
                />
                <ApiExample
                    title="CSS theme variables"
                    description="The theme enables CSS variables so palette values can be shared with CSS. This demo stays in light mode to keep the example focused."
                    code={'const theme = createTheme({ cssVariables: true });\n\n/* generated by the MUI theme */\n--mui-palette-primary-main: #2d6c5b;'}
                />
            </section>
        </div>
    );
};

const ThemeToken = ({ label, value, detail }) => (
    <Paper className="theme-token-card" variant="outlined">
        <span className="section-label">{label}</span>
        <strong>{value}</strong>
        <code>{detail}</code>
    </Paper>
);

const ApiExample = ({ title, description, code }) => (
    <Paper className="api-example" variant="outlined">
        <Typography component="h3" variant="h3">{title}</Typography>
        <Typography variant="body2" color="text.secondary">{description}</Typography>
        <pre><code>{code}</code></pre>
    </Paper>
);

export default ThemeWorkbenchPage;
