// PatternReviewPage.jsx: Lets a person try four small combinations of MUI parts.
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    Alert,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Stack,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Tabs,
    TextField,
    Typography,
} from "@mui/material";
import { FiArrowRight, FiCheckSquare, FiLayers } from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";

const patterns = [
    { id: "form", label: "Validated form", description: "Labels, helper text, a Select, and a clear submit result." },
    { id: "data", label: "Data surface", description: "A compact table with status labels and a useful empty-state action." },
    { id: "overlay", label: "Overlay flow", description: "A focused review dialog that leaves the page layout in place." },
    { id: "navigation", label: "Navigation", description: "Breadcrumbs and tabs that keep a small workspace easy to scan." },
];

const PatternReviewPage = () => {
    const [activePattern, setActivePattern] = useState("form");
    const [name, setName] = useState("");
    const [category, setCategory] = useState("Input");
    const [submitted, setSubmitted] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");
    const currentPattern = patterns.find(({ id }) => id === activePattern);

    const submitForm = (event) => {
        event.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="Component combinations"
                title="Pattern review"
                description="Try a few real combinations before you reuse them in a larger screen. Each control below changes the preview."
                icon={FiLayers}
            />

            <Paper className="pattern-selector" variant="outlined">
                <div className="pattern-selector-heading">
                    <div>
                        <Typography component="h2" variant="h3">Choose a pattern</Typography>
                        <Typography variant="body2" color="text.secondary">Small examples stay focused on the interaction.</Typography>
                    </div>
                    <span className="pattern-count">{patterns.length} patterns</span>
                </div>
                <div className="pattern-options" role="tablist" aria-label="Pattern examples">
                    {patterns.map((pattern) => (
                        <button
                            key={pattern.id}
                            type="button"
                            role="tab"
                            aria-selected={activePattern === pattern.id}
                            className={`pattern-option${activePattern === pattern.id ? " is-active" : ""}`}
                            onClick={() => setActivePattern(pattern.id)}
                        >
                            <span className="pattern-option-icon"><FiCheckSquare aria-hidden="true" /></span>
                            <span><strong>{pattern.label}</strong><small>{pattern.description}</small></span>
                        </button>
                    ))}
                </div>
            </Paper>

            <section className="pattern-workspace" aria-live="polite">
                <div className="pattern-explanation">
                    <span className="eyebrow">Selected pattern</span>
                    <Typography component="h2" variant="h2">{currentPattern.label}</Typography>
                    <Typography color="text.secondary">{currentPattern.description}</Typography>
                    <div className="pattern-parts">
                        <span className="section-label">Parts used</span>
                        <div className="prop-list">
                            {(activePattern === "form"
                                ? ["TextField", "FormControl", "Select", "FormHelperText", "Alert"]
                                : activePattern === "data"
                                  ? ["Table", "TableCell", "Chip", "Button"]
                                  : activePattern === "overlay"
                                    ? ["Dialog", "DialogActions", "disableScrollLock"]
                                    : ["Breadcrumbs", "Tabs", "Tab", "NavLink"]
                            ).map((part) => <code key={part}>{part}</code>)}
                        </div>
                    </div>
                </div>

                <Paper className="pattern-preview" variant="outlined">
                    {activePattern === "form" ? (
                        <form className="pattern-form" onSubmit={submitForm} noValidate>
                            <div>
                                <Typography component="h3" variant="h3">Add a component note</Typography>
                                <Typography variant="body2" color="text.secondary">Use a short label so the catalog team can find it again.</Typography>
                            </div>
                            <TextField
                                label="Note title"
                                value={name}
                                onChange={(event) => {
                                    setName(event.target.value);
                                    setSubmitted(false);
                                }}
                                error={submitted && !name.trim()}
                                helperText={submitted && !name.trim() ? "Enter a title before saving." : "For example, explain why this pattern helps."}
                                required
                                fullWidth
                            />
                            <FormControl fullWidth>
                                <InputLabel id="pattern-category-label">Category</InputLabel>
                                <Select
                                    labelId="pattern-category-label"
                                    label="Category"
                                    value={category}
                                    onChange={(event) => setCategory(event.target.value)}
                                    MenuProps={{ disableScrollLock: true }}
                                >
                                    <MenuItem value="Input">Input</MenuItem>
                                    <MenuItem value="Navigation">Navigation</MenuItem>
                                    <MenuItem value="Feedback">Feedback</MenuItem>
                                </Select>
                            </FormControl>
                            <div className="pattern-form-actions">
                                <FormControlLabel control={<Checkbox defaultChecked />} label="Keep this note private to the demo" />
                                <Button variant="contained" type="submit">Save note</Button>
                            </div>
                            {submitted && name.trim() ? <Alert severity="success">“{name.trim()}” was added to the {category} examples.</Alert> : null}
                        </form>
                    ) : null}

                    {activePattern === "data" ? (
                        <div className="pattern-table-wrap">
                            <div className="pattern-table-heading">
                                <div><Typography component="h3" variant="h3">Review queue</Typography><Typography variant="body2" color="text.secondary">Three small rows are enough for a quick scan.</Typography></div>
                                <Button variant="text" endIcon={<FiArrowRight />}>All items</Button>
                            </div>
                            <Table size="small" aria-label="Pattern review queue">
                                <TableHead><TableRow><TableCell>Component</TableCell><TableCell>Owner</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
                                <TableBody>
                                    <TableRow><TableCell>Switch</TableCell><TableCell>Maya</TableCell><TableCell><span className="table-status status-ready">Ready</span></TableCell></TableRow>
                                    <TableRow><TableCell>Menu</TableCell><TableCell>Rohan</TableCell><TableCell><span className="table-status status-review">Review</span></TableCell></TableRow>
                                    <TableRow><TableCell>Stepper</TableCell><TableCell>Leela</TableCell><TableCell><span className="table-status status-ready">Ready</span></TableCell></TableRow>
                                </TableBody>
                            </Table>
                        </div>
                    ) : null}

                    {activePattern === "overlay" ? (
                        <Card className="overlay-pattern-card" variant="outlined">
                            <CardContent>
                                <Typography component="h3" variant="h3">Campaign sign-off</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Check the summary before you confirm the shared pattern.</Typography>
                                <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                                    <Button variant="contained" onClick={() => setDialogOpen(true)}>Review sign-off</Button>
                                    <Button variant="outlined" onClick={() => setDialogOpen(true)}>Preview details</Button>
                                </Stack>
                            </CardContent>
                            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} disableScrollLock aria-labelledby="pattern-dialog-title">
                                <DialogTitle id="pattern-dialog-title">Confirm this pattern?</DialogTitle>
                                <DialogContent><Typography color="text.secondary">This dialog gives the decision a clear title, short explanation, and explicit choices.</Typography></DialogContent>
                                <DialogActions><Button onClick={() => setDialogOpen(false)}>Cancel</Button><Button variant="contained" onClick={() => setDialogOpen(false)}>Confirm</Button></DialogActions>
                            </Dialog>
                        </Card>
                    ) : null}

                    {activePattern === "navigation" ? (
                        <div className="navigation-pattern">
                            <Breadcrumbs>
                                <NavLink to="/" data-title="Go to overview">Workbench</NavLink>
                                <NavLink to="/catalog" data-title="Open component catalog">Catalog</NavLink>
                                <Typography color="text.primary">Inputs</Typography>
                            </Breadcrumbs>
                            <Tabs value={activeTab} onChange={(_, nextValue) => setActiveTab(nextValue)} aria-label="Pattern navigation example">
                                <Tab value="overview" label="Overview" />
                                <Tab value="states" label="States" />
                                <Tab value="usage" label="Usage" />
                            </Tabs>
                            <Typography variant="body2" color="text.secondary">Showing the {activeTab} section. These tabs switch related content without leaving the page.</Typography>
                        </div>
                    ) : null}
                </Paper>
            </section>

            <Paper className="project-pattern-note" variant="outlined">
                <div><Typography fontWeight={650}>MUI X workflows already exist in the collection</Typography><Typography variant="body2" color="text.secondary">Open the linked project to see a larger pattern in its real workflow.</Typography></div>
                <div className="project-reference-list">
                    <a href="https://10-frameboard-creative-assets-and-c.vercel.app/campaigns" target="_blank" rel="noreferrer" data-title="Open Frameboard Data Grid example">Data Grid in Frameboard <FiArrowRight aria-hidden="true" /></a>
                    <a href="https://02-fieldops-service-dispatch-and-as.vercel.app/" target="_blank" rel="noreferrer" data-title="Open FieldOps calendar example">Event Calendar in FieldOps <FiArrowRight aria-hidden="true" /></a>
                </div>
            </Paper>
        </div>
    );
};

export default PatternReviewPage;
