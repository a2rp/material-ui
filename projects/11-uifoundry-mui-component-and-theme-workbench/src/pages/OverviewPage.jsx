// OverviewPage.jsx: Summarizes catalog scope and links to the main workbench tasks.
import { NavLink } from "react-router-dom";
import { Button, LinearProgress, Paper, Typography } from "@mui/material";
import { FiArrowRight, FiBookOpen, FiBox, FiLayers, FiSliders } from "react-icons/fi";

import MetricCard from "../components/ui/MetricCard.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import { catalogItems, componentFamilies, coreCatalog, ecosystemCatalog, projectAudit, recipeCatalog } from "../data/componentCatalog.js";

const OverviewPage = () => {
    const liveCoreExamples = coreCatalog.filter((item) => item.kind === "core").length;
    const needsReviewCount = catalogItems.filter((item) => item.status === "Needs review").length;
    const familyTotals = componentFamilies.map((family) => ({
        ...family,
        count: coreCatalog.filter((item) => item.family === family.id).length,
    }));
    const maxFamilyCount = Math.max(...familyTotals.map(({ count }) => count));

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="Design system workspace"
                title="Build a consistent UI toolkit"
                description="Review the components your team can use, compare practical patterns, and tune the shared theme before carrying those choices into another app."
                icon={FiBox}
                action={
                    <Button component={NavLink} to="/catalog" variant="contained" endIcon={<FiArrowRight />}>
                        Browse the catalog
                    </Button>
                }
            />

            <section className="metric-grid" aria-label="Catalog coverage summary">
                <MetricCard label="MUI Core entries" value={coreCatalog.length} detail="Official component families checked" icon={FiBox} tone="green" />
                <MetricCard label="Interactive examples" value={liveCoreExamples} detail="Try the behavior in this app" icon={FiLayers} tone="blue" />
                <MetricCard label="MUI X and Lab" value={ecosystemCatalog.length} detail="Linked to working project examples" icon={FiSliders} tone="plum" />
                <MetricCard label="Base UI recipes" value={recipeCatalog.length} detail="Number Field and Menubar references" icon={FiBookOpen} tone="clay" />
            </section>

            <section className="overview-content-grid">
                <Paper className="coverage-panel" variant="outlined">
                    <div className="panel-heading">
                        <div><Typography component="h2" variant="h3">Core component families</Typography><Typography variant="body2" color="text.secondary">The counts come from the same catalog used by the search page.</Typography></div>
                        <Button component={NavLink} to="/catalog" variant="text" endIcon={<FiArrowRight />}>Open catalog</Button>
                    </div>
                    <div className="coverage-list">
                        {familyTotals.map(({ id, description, count }) => (
                            <div className="coverage-row" key={id}>
                                <div className="coverage-row-label"><strong>{id}</strong><span>{count} entries</span></div>
                                <LinearProgress variant="determinate" value={(count / maxFamilyCount) * 100} aria-label={`${id} family relative size`} />
                                <Typography variant="caption" color="text.secondary">{description}</Typography>
                            </div>
                        ))}
                    </div>
                </Paper>

                <Paper className="start-panel" variant="outlined">
                    <span className="eyebrow">A simple workflow</span>
                    <Typography component="h2" variant="h3">Choose a component with context</Typography>
                    <div className="workflow-step"><span>01</span><div><strong>Find it</strong><small>Search by component name or family.</small></div></div>
                    <div className="workflow-step"><span>02</span><div><strong>Try it</strong><small>Change a value and inspect a practical state.</small></div></div>
                    <div className="workflow-step"><span>03</span><div><strong>Reuse a pattern</strong><small>See how the component fits a form or page flow.</small></div></div>
                    <Button component={NavLink} to="/patterns" variant="outlined" endIcon={<FiArrowRight />}>Review patterns</Button>
                </Paper>
            </section>

            <section className="project-audit-panel">
                <div className="panel-heading">
                    <div><Typography component="h2" variant="h3">Examples in projects 00 to 10</Typography><Typography variant="body2" color="text.secondary">UI Foundry reuses existing MUI X and Lab workflows instead of copying their complete products.</Typography></div>
                    <span className="audit-count">{projectAudit.length} project references</span>
                </div>
                <div className="project-audit-grid">
                    {projectAudit.map((project) => (
                        <Paper className="project-audit-card" key={project.number} variant="outlined">
                            <div className="project-number">{project.number}</div>
                            <div><Typography component="h3" variant="h3">{project.name}</Typography><Typography variant="body2" color="text.secondary">{project.notes}</Typography></div>
                            <a href={project.url} target="_blank" rel="noreferrer" data-title={`Open ${project.name}`} aria-label={`Open ${project.name}`}><FiArrowRight aria-hidden="true" /></a>
                        </Paper>
                    ))}
                </div>
            </section>

            <Paper className="overview-guide-callout" variant="outlined">
                <span className="callout-icon"><FiBookOpen aria-hidden="true" /></span>
                <div><Typography fontWeight={650}>New to MUI?</Typography><Typography variant="body2" color="text.secondary">The project guide explains the packages, component families, theme APIs, and where the examples live in the source.</Typography></div>
                <Button component={NavLink} to="/guide" variant="text" endIcon={<FiArrowRight />}>Read the guide</Button>
            </Paper>

            <div className="catalog-limit-note">
                <Typography variant="caption" color="text.secondary">UI Foundry is a frontend learning demo. It uses free MUI Core and MUI X Community examples. No Pro or Premium features are included. Local edits reset on refresh.</Typography>
                <span>{catalogItems.length} entries · {needsReviewCount} flagged for review</span>
            </div>
        </div>
    );
};

export default OverviewPage;
