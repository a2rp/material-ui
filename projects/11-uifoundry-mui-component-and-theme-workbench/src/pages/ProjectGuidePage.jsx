// ProjectGuidePage.jsx: Explains UI Foundry, its MUI coverage, and its source map.
import { NavLink } from "react-router-dom";
import { Button, Chip, Paper, Typography } from "@mui/material";
import { FiArrowRight, FiBookOpen, FiExternalLink } from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";
import { componentFamilies, coreCatalog, ecosystemCatalog, recipeCatalog } from "../data/componentCatalog.js";

const pageSections = [
    { id: "workflows", label: "Workflows" },
    { id: "mui-core", label: "MUI Core" },
    { id: "mui-system", label: "MUI System" },
    { id: "ecosystem", label: "MUI X and Lab" },
    { id: "architecture", label: "App structure" },
    { id: "packages", label: "Packages and limits" },
];

const projectFiles = [
    ["src/main.jsx", "Mounts React and BrowserRouter."],
    ["src/App.jsx", "Owns the in-memory theme settings, creates the active theme, and renders CssBaseline."],
    ["src/AppRoutes.jsx", "Defines lazy-loaded routes and scrolls the page to the top when the pathname changes."],
    ["src/theme.js", "Uses createTheme to set palette, typography, spacing, breakpoints, shape, transitions, defaults, variants, and overrides."],
    ["src/data/componentCatalog.js", "Stores the official component list, summaries, important props, examples, package status, and project references."],
    ["src/components/catalog/ComponentPreview.jsx", "Renders the selected component's working local example and owns its small demo state."],
    ["src/components/app/AppShell.jsx", "Keeps the fixed desktop navigation, route label, page content, and shared footer in one shell."],
    ["src/components/app/Footer.jsx", "Renders the required two-row credit and accessible social links."],
    ["src/components/ui/ScrollToTopButton.jsx", "Shows the shared Back to top button after a modest scroll and respects reduced motion."],
    ["src/pages/OverviewPage.jsx", "Derives the coverage counts from the catalog and links to the main workflows."],
    ["src/pages/ComponentCatalogPage.jsx", "Searches and filters catalog items, writes selection to the item query parameter, and shows its detail and example."],
    ["src/pages/PatternReviewPage.jsx", "Shows a validated form, compact table, modal review, and navigation pattern."],
    ["src/pages/ThemeWorkbenchPage.jsx", "Changes theme tokens in memory and reads the active palette, spacing, breakpoints, z-index, and transitions."],
    ["src/pages/ProjectGuidePage.jsx", "Explains the product, MUI coverage boundaries, workflows, and source responsibilities."],
];

const ProjectGuidePage = () => (
    <div className="page-stack guide-page">
        <PageIntro
            eyebrow="Project documentation"
            title="Project guide"
            description="A beginner-friendly map of the app, the MUI pieces it uses, and where to find them in the source."
            icon={FiBookOpen}
            action={<Chip label="About UI Foundry" variant="outlined" color="primary" />}
        />

        <Paper className="guide-introduction" variant="outlined">
            <span className="eyebrow">What this app does</span>
            <Typography component="h2" variant="h2">A practical MUI workbench for product teams</Typography>
            <Typography>UI Foundry is a design-system workbench for small product teams that need a clear reference for the components and shared patterns they use across apps. It helps designers and developers compare a component's job, see important states, test a working example, and agree on a few shared theme tokens before implementing a screen.</Typography>
            <Typography>It addresses a familiar problem: two teams can choose the same UI library but apply its controls, spacing, colors, and feedback in different ways. The catalog makes the available building blocks easier to find, the pattern page shows how related components fit together, and the theme page lets people try changes against the same preview.</Typography>
            <Typography color="text.secondary">This is a frontend learning demo with fictional examples. It has no accounts, backend, design-token publishing service, permanent storage, or connection to another design system. Theme edits and preview values reset on refresh.</Typography>
        </Paper>

        <Paper className="guide-toc" variant="outlined">
            <Typography component="h2" variant="h3">On this page</Typography>
            <nav aria-label="Project guide sections">
                {pageSections.map(({ id, label }) => <a key={id} href={`#${id}`} data-title={`Jump to ${label}`}>{label}</a>)}
            </nav>
        </Paper>

        <GuideSection id="workflows" title="Workflows" eyebrow="How the workbench is organized">
            <div className="guide-card-grid">
                <GuideCard title="1. Find a component" route="/catalog" routeLabel="Open the component catalog">Search by component, package, or family. Selecting a row stores its ID in `?item=` so the choice is restored and highlighted when the URL opens again.</GuideCard>
                <GuideCard title="2. Check a pattern" route="/patterns" routeLabel="Open pattern review">Choose a small workflow example. Try validation, a data surface, a dialog, or related navigation controls to see how the parts behave together.</GuideCard>
                <GuideCard title="3. Adjust the theme" route="/theme" routeLabel="Open the theme workbench">Change the primary color, spacing base, or corner radius. App-level state updates the ThemeProvider, so visible MUI components use the new values right away.</GuideCard>
            </div>
        </GuideSection>

        <GuideSection id="mui-core" title="Material UI Core" eyebrow="Official component families">
            <Typography color="text.secondary">
                The catalog checks the official component families and separates real package components from recipes.
                It contains {coreCatalog.length} Core catalog records, and {coreCatalog.filter((item) => item.kind === "core").length} have a working preview.
                The remaining records explain Transfer List as a composition recipe and describe InitColorSchemeScript and NoSsr for server-rendered apps.
            </Typography>
            <div className="guide-family-grid">
                {componentFamilies.map((family) => {
                    const items = coreCatalog.filter((item) => item.family === family.id);

                    return (
                        <Paper className="guide-family-card" key={family.id} variant="outlined">
                            <div><Typography component="h3" variant="h3">{family.id}</Typography><Chip label={`${items.length} entries`} size="small" /></div>
                            <Typography variant="body2" color="text.secondary">{family.description}</Typography>
                            <p>{items.map((item) => item.name).join(", ")}</p>
                        </Paper>
                    );
                })}
            </div>
            <div className="guide-note"><strong>How to read an entry:</strong><span>Choose an item to see its purpose, package, a few important props, a working example, a usage snippet, and the separate official API link. A name in a list is not counted as demonstrated by itself.</span></div>
            <a className="guide-external-link" href="https://mui.com/material-ui/all-components/" target="_blank" rel="noreferrer" data-title="Open the official MUI Core catalog">Open the official Material UI component catalog <FiExternalLink aria-hidden="true" /></a>
        </GuideSection>

        <GuideSection id="mui-system" title="MUI System and theme APIs" eyebrow="Consistent layout and styling">
            <Typography>MUI System provides theme-aware layout and style utilities. In UI Foundry, <code>Box</code>, <code>Container</code>, <code>Grid</code>, and <code>Stack</code> arrange content. The <code>sx</code> prop handles one-off styles in the component where they are needed. It understands ordinary CSS and can map spacing, color, shape, and responsive values to the theme.</Typography>
            <div className="guide-api-grid">
                <ApiDescription title="ThemeProvider and createTheme">The app creates one theme in <code>src/theme.js</code> and wraps the shell in ThemeProvider. createTheme fills in defaults and accepts the editable palette, typography, spacing, shape, component defaults, variants, and style overrides.</ApiDescription>
                <ApiDescription title="useTheme and useMediaQuery">ThemeWorkbenchPage calls useTheme to read the active values. It passes a theme breakpoint to useMediaQuery because that page needs a JavaScript answer for the current preview layout. Most layout changes use responsive sx or CSS instead.</ApiDescription>
                <ApiDescription title="styled and sx">The reusable TokenStatus chip uses styled because its palette-aware rule is reused by the preview. Cards and responsive layout values use sx because those styles belong to one visible example.</ApiDescription>
                <ApiDescription title="Spacing, z-index, and transitions">The guide exposes the active spacing unit, modal z-index, and transition timing. These values keep gaps, overlays, and small motion decisions consistent.</ApiDescription>
            </div>
            <Typography variant="body2" color="text.secondary">This Vite app is client-rendered. NoSsr is useful for a client-only dependency or intentional deferred rendering in an app that also renders on the server. InitColorSchemeScript is useful before the first paint in a server-rendered app with color schemes. Neither is needed for this light-only client demo.</Typography>
            <a className="guide-external-link" href="https://mui.com/system/getting-started/" target="_blank" rel="noreferrer" data-title="Open MUI System documentation">Open MUI System documentation <FiExternalLink aria-hidden="true" /></a>
        </GuideSection>

        <GuideSection id="ecosystem" title="MUI X, Lab, and Base UI recipes" eyebrow="Separate packages and status">
            <Typography>MUI X and MUI Lab examples live in the other apps so the workbench can link to complete workflows without copying them. The MUI X links use Community features only. Lab components are labeled as Lab because they come from the pre-release Lab package. Versions checked on December 29, 2026: Material UI Core 9.6.0, MUI X Community 9.20.0, and Base UI 1.10.0.</Typography>
            <div className="ecosystem-list">
                {ecosystemCatalog.map((item) => (
                    <div className="ecosystem-row" key={item.id}>
                        <div><strong>{item.name}</strong><small>{item.packageName} · {item.status}</small><p>{item.summary}</p></div>
                        <div className="ecosystem-links">
                            <a href={item.docsUrl} target="_blank" rel="noreferrer" data-title={`Open official ${item.name} docs`}>Official docs <FiExternalLink aria-hidden="true" /></a>
                            <a href={item.projectUrl} target="_blank" rel="noreferrer" data-title="Open project README and examples">Project README <FiArrowRight aria-hidden="true" /></a>
                        </div>
                    </div>
                ))}
            </div>
            <div className="guide-recipe-grid">
                {recipeCatalog.map((item) => (
                    <Paper className="guide-recipe-card" key={item.id} variant="outlined">
                        <Chip label="Base UI recipe" size="small" color="secondary" variant="outlined" />
                        <Typography component="h3" variant="h3">{item.name}</Typography>
                        <Typography variant="body2" color="text.secondary">{item.summary}</Typography>
                        <div className="ecosystem-links">
                            <a href={item.docsUrl} target="_blank" rel="noreferrer" data-title={`Open official ${item.name} recipe`}>Official recipe <FiExternalLink aria-hidden="true" /></a>
                            <a href="https://github.com/a2rp/material-ui/blob/main/projects/12-base-ui-accessible-operations-workbench/readme.txt" target="_blank" rel="noreferrer" data-title="Open the companion Base UI project brief">Project 12 brief <FiArrowRight aria-hidden="true" /></a>
                        </div>
                    </Paper>
                ))}
            </div>
        </GuideSection>

        <GuideSection id="architecture" title="App structure and state" eyebrow="How the code fits together">
            <Typography>The five routes are lazy-loaded from <code>AppRoutes.jsx</code>. Each route gets a pathname-keyed Suspense boundary with a small out-of-flow spinner. The component selection is URL state because people should be able to share or reload a specific catalog item. Theme controls and short previews stay in React state because they are temporary learning interactions.</Typography>
            <Typography>The app does not use Context directly, localStorage, an ErrorBoundary, or a server. ThemeProvider internally shares the MUI theme, which is the intended library API. The nearest page or app component owns the state that its child controls need.</Typography>
            <div className="source-map">
                {projectFiles.map(([file, responsibility]) => (
                    <div className="source-row" key={file}><code>{file}</code><span>{responsibility}</span></div>
                ))}
            </div>
        </GuideSection>

        <GuideSection id="packages" title="Packages and limits" eyebrow="What this demo includes">
            <div className="package-grid">
                <PackageCard name="@mui/material" detail="Material UI Core components, styles, theme, and layout primitives." />
                <PackageCard name="@mui/icons-material" detail="A purposeful Material icon example. React Icons are used for ordinary app chrome." />
                <PackageCard name="react-icons" detail="Icons used in the sidebar, page headings, action links, and footer." />
                <PackageCard name="@emotion/react and @emotion/styled" detail="The styling engine used by Material UI and its styled API." />
                <PackageCard name="React Router" detail="Five client-side routes and URL-backed component selection." />
            </div>
            <Typography variant="body2" color="text.secondary">MUI X Community and Lab are linked to projects that already use them. UI Foundry does not import Pro or Premium packages. The data and interaction states are fictional and reset when the page reloads.</Typography>
            <div className="guide-actions">
                <Button component={NavLink} to="/catalog" variant="contained" endIcon={<FiArrowRight />}>Back to component catalog</Button>
                <a href="https://mui.com/" target="_blank" rel="noreferrer" data-title="Open the MUI documentation">MUI documentation <FiExternalLink aria-hidden="true" /></a>
            </div>
        </GuideSection>
    </div>
);

const GuideSection = ({ id, title, eyebrow, children }) => (
    <section id={id} className="guide-section">
        <div className="guide-section-heading"><span className="eyebrow">{eyebrow}</span><Typography component="h2" variant="h2">{title}</Typography></div>
        <div className="guide-section-content">{children}</div>
    </section>
);

const GuideCard = ({ title, route, routeLabel, children }) => (
    <Paper className="guide-workflow-card" variant="outlined">
        <Typography component="h3" variant="h3">{title}</Typography>
        <Typography variant="body2" color="text.secondary">{children}</Typography>
        <Button component={NavLink} to={route} variant="text" endIcon={<FiArrowRight />} data-title={routeLabel}>{routeLabel}</Button>
    </Paper>
);

const ApiDescription = ({ title, children }) => (
    <Paper className="guide-api-card" variant="outlined"><Typography component="h3" variant="h3">{title}</Typography><Typography variant="body2" color="text.secondary">{children}</Typography></Paper>
);

const PackageCard = ({ name, detail }) => (
    <Paper className="package-card" variant="outlined"><code>{name}</code><Typography variant="body2" color="text.secondary">{detail}</Typography></Paper>
);

export default ProjectGuidePage;
