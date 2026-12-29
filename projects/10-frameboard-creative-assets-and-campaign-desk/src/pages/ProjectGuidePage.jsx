// src/pages/ProjectGuidePage.jsx explains the product and its MUI implementation.
import { NavLink } from "react-router-dom";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Divider,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
} from "@mui/material";
import {
    FiActivity,
    FiArrowDown,
    FiArrowRight,
    FiBarChart2,
    FiCheckCircle,
    FiChevronDown,
    FiCode,
    FiDatabase,
    FiFolder,
    FiGrid,
    FiLayers,
    FiMonitor,
    FiMousePointer,
    FiShield,
    FiTrendingUp,
    FiType,
    FiZap,
} from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";

const sections = [
    { id: "product", label: "What Frameboard does" },
    { id: "workflows", label: "Workflows" },
    { id: "mui-components", label: "MUI components" },
    { id: "structure", label: "App structure" },
    { id: "limits", label: "Demo boundaries" },
];

const componentRows = [
    {
        component: "Material UI Core",
        role: "ThemeProvider shares the theme and CssBaseline applies the browser reset. Buttons, cards, inputs, menus, dialogs, tooltips, chips, modal, transition, layout pieces, feedback, and typography build the screens.",
    },
    {
        component: "MUI X Data Grid Community",
        role: "Campaign queue and insight rows with sorting, selection, pagination, column menus, quick external search, and inline editing on the campaign grid.",
    },
    {
        component: "MUI X Charts Community",
        role: "Line chart for weekly spend or reach and scatter chart for planned budget against audience reach.",
    },
    {
        component: "MUI X Tree View Community",
        role: "SimpleTreeView and TreeItem form the browsable asset folder tree.",
    },
    {
        component: "MUI Lab",
        role: "Masonry lays out the variable-height gallery, and Timeline presents campaign activity.",
    },
    {
        component: "MUI ImageList",
        role: "Regular asset gallery view with consistent columns and spacing.",
    },
    {
        component: "MUI System and styled()",
        role: "Container keeps the content width readable, sx handles a responsive filter row, and styled() makes the shared status chip use theme colors.",
    },
    {
        component: "MUI icons",
        role: "PaletteOutlined adds one purposeful Material icon beside the creative review summary; React Icons handle the rest of the interface.",
    },
    {
        component: "React Icons",
        role: "Small navigation, status, action, and section icons across the interface.",
    },
];

const workflowCards = [
    {
        icon: FiActivity,
        title: "Campaign reviews",
        copy: "Search or filter the campaign queue. Edit a campaign cell, select rows, inspect linked creative files, change the owner or status, and read the recent activity timeline.",
    },
    {
        icon: FiFolder,
        title: "Asset library",
        copy: "Choose an asset folder in the tree, search by file or owner, filter by type, and switch between a regular image list and a Masonry gallery.",
    },
    {
        icon: FiMousePointer,
        title: "Asset feedback",
        copy: "Open any creative preview to see its owner, folder, dimensions, version, and status. Add a review note, then request review or mark it approved.",
    },
    {
        icon: FiBarChart2,
        title: "Insights",
        copy: "Select a campaign and a trend metric. The line chart, budget and reach scatter plot, and data table all use the selected campaign set.",
    },
];

const ProjectGuidePage = () => (
    <div className="page-stack guide-page">
        <PageIntro
            eyebrow="Learn the workspace"
            title="Project guide"
            description="A practical tour of Frameboard, the creative work it organizes, and the Material UI tools behind each screen."
            icon={FiCode}
        />

        <Alert severity="info" variant="outlined" className="guide-intro-alert">
            Frameboard is a fictional creative operations desk for small in-house brand and
            marketing teams. It brings campaign planning, asset review, and lightweight performance
            reporting into one place, so teammates can answer: what is being made, who owns it, what
            needs feedback, and how a launch is progressing?
        </Alert>

        <Card className="guide-toc-card">
            <CardContent>
                <Typography component="h2" variant="h3">
                    On this page
                </Typography>
                <div className="guide-toc-links">
                    {sections.map((section) => (
                        <Button
                            key={section.id}
                            href={`#${section.id}`}
                            size="small"
                            variant="outlined"
                            endIcon={<FiArrowDown />}
                        >
                            {section.label}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>

        <section className="guide-section" id="product">
            <div className="guide-section-heading">
                <span className="guide-section-icon">
                    <FiZap />
                </span>
                <div>
                    <span className="eyebrow">The product</span>
                    <Typography component="h2" variant="h2">
                        What Frameboard does
                    </Typography>
                </div>
            </div>
            <Typography>
                Creative work is spread across campaign notes, shared folders, review comments, and
                status updates. Frameboard gives a small team one calm work surface for coordinating
                that work. The overview shows the current workload, Campaigns tracks ownership and
                approval progress, Asset library keeps files findable and reviewable, and Insights
                gives the team a compact view of spend and reach.
            </Typography>
            <div className="guide-fact-grid">
                <div>
                    <span>Intended for</span>
                    <strong>Brand, design, and campaign teams</strong>
                </div>
                <div>
                    <span>Core problem</span>
                    <strong>Scattered creative work and unclear review status</strong>
                </div>
                <div>
                    <span>Demo data</span>
                    <strong>Fictional teams, campaigns, files, and metrics</strong>
                </div>
            </div>
            <Button component={NavLink} to="/" endIcon={<FiArrowRight />}>
                Back to overview
            </Button>
        </section>

        <section className="guide-section" id="workflows">
            <div className="guide-section-heading">
                <span className="guide-section-icon tone-green">
                    <FiLayers />
                </span>
                <div>
                    <span className="eyebrow">How people use it</span>
                    <Typography component="h2" variant="h2">
                        Workflows
                    </Typography>
                </div>
            </div>
            <div className="guide-workflow-grid">
                {workflowCards.map(({ icon: Icon, title, copy }, index) => (
                    <Card className="guide-workflow-card" key={title}>
                        <CardContent>
                            <span className="workflow-number">0{index + 1}</span>
                            <span className="guide-workflow-icon">
                                <Icon />
                            </span>
                            <Typography component="h3" variant="h3">
                                {title}
                            </Typography>
                            <Typography>{copy}</Typography>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        <section className="guide-section" id="mui-components">
            <div className="guide-section-heading">
                <span className="guide-section-icon tone-blue">
                    <FiGrid />
                </span>
                <div>
                    <span className="eyebrow">What is used and why</span>
                    <Typography component="h2" variant="h2">
                        MUI components and packages
                    </Typography>
                </div>
            </div>
            <Typography className="guide-lead">
                The examples use the free Community components and focus on practical patterns. Each
                package has a clear job in the app.
            </Typography>
            <div className="component-table-wrap">
                <table className="component-table">
                    <thead>
                        <tr>
                            <th>Package or component</th>
                            <th>How Frameboard uses it</th>
                        </tr>
                    </thead>
                    <tbody>
                        {componentRows.map((row) => (
                            <tr key={row.component}>
                                <th scope="row">{row.component}</th>
                                <td>{row.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="guide-detail-grid">
                <Card className="guide-detail-card">
                    <CardContent>
                        <FiDatabase className="guide-detail-icon" />
                        <Typography component="h3" variant="h3">
                            Data Grid editing
                        </Typography>
                        <Typography>
                            The campaign grid declares editable fields in its columns. When a cell
                            is committed, <code>processRowUpdate</code> returns the new row and the
                            page updates the in-memory campaign list. Sorting, checkbox selection,
                            pagination, and column menus are Data Grid behavior. Search and status
                            controls narrow the rows before they enter the grid.
                        </Typography>
                    </CardContent>
                </Card>
                <Card className="guide-detail-card">
                    <CardContent>
                        <FiMonitor className="guide-detail-icon" />
                        <Typography component="h3" variant="h3">
                            Tree, gallery, and preview
                        </Typography>
                        <Typography>
                            <code>SimpleTreeView</code> selects a folder and the asset filter
                            includes its children. The regular view uses <code>ImageList</code>; the
                            alternate view uses Lab <code>Masonry</code> for mixed portrait and
                            landscape artwork. A Core <code>Modal</code> with <code>Fade</code>{" "}
                            opens the selected asset.
                        </Typography>
                    </CardContent>
                </Card>
                <Card className="guide-detail-card">
                    <CardContent>
                        <FiTrendingUp className="guide-detail-icon" />
                        <Typography component="h3" variant="h3">
                            Charts that respond to controls
                        </Typography>
                        <Typography>
                            The Insights page derives chart series and rows from the chosen
                            campaign. Its metric selector switches the line chart between spend and
                            reach, while its campaign selector narrows both charts and the table.
                            The scatter plot compares each campaign’s budget and estimated reach.
                        </Typography>
                    </CardContent>
                </Card>
                <Card className="guide-detail-card">
                    <CardContent>
                        <FiType className="guide-detail-icon" />
                        <Typography component="h3" variant="h3">
                            Theme and responsive layout
                        </Typography>
                        <Typography>
                            <code>createTheme</code> in <code>src/theme.js</code> centralizes
                            palette, 16px typography baseline, spacing, breakpoints, z-index,
                            transitions, a Button variant, component defaults, and overrides.{" "}
                            <code>styled()</code> applies theme colors to status chips.{" "}
                            <code>sx</code> adapts the Insights filters at responsive breakpoints.
                            The app uses CSS for other layout changes because they do not need
                            JavaScript-only behavior.
                        </Typography>
                    </CardContent>
                </Card>
            </div>

            <Accordion className="guide-accordion">
                <AccordionSummary expandIcon={<FiChevronDown />}>
                    <Typography variant="h3">Why these MUI choices fit this product</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <List dense>
                        <ListItem>
                            <ListItemIcon>
                                <FiCheckCircle />
                            </ListItemIcon>
                            <ListItemText
                                primary="MUI Core"
                                secondary="Provides consistent controls, accessible dialog behavior, responsive layout building blocks, and a shared visual language."
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <FiCheckCircle />
                            </ListItemIcon>
                            <ListItemText
                                primary="Data Grid Community"
                                secondary="Useful for a campaign work queue where people sort, filter, select, paginate, and directly correct a few fields."
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <FiCheckCircle />
                            </ListItemIcon>
                            <ListItemText
                                primary="Charts Community"
                                secondary="Shows two simple relationships that answer concrete questions without a paid chart feature."
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <FiCheckCircle />
                            </ListItemIcon>
                            <ListItemText
                                primary="Tree View Community"
                                secondary="Makes the folder hierarchy visible and lets folder choice directly drive the asset results."
                            />
                        </ListItem>
                    </List>
                </AccordionDetails>
            </Accordion>
        </section>

        <section className="guide-section" id="structure">
            <div className="guide-section-heading">
                <span className="guide-section-icon tone-amber">
                    <FiCode />
                </span>
                <div>
                    <span className="eyebrow">Where the code lives</span>
                    <Typography component="h2" variant="h2">
                        App structure
                    </Typography>
                </div>
            </div>
            <div className="source-map">
                <div>
                    <code>src/App.jsx</code>
                    <span>Shared demo state and app shell</span>
                </div>
                <div>
                    <code>src/AppRoutes.jsx</code>
                    <span>Lazy route definitions and page loading fallback</span>
                </div>
                <div>
                    <code>src/theme.js</code>
                    <span>Material UI palette, typography, and component defaults</span>
                </div>
                <div>
                    <code>src/data/frameboardData.js</code>
                    <span>Fictional campaign, folder, and asset seed data</span>
                </div>
                <div>
                    <code>src/pages/</code>
                    <span>Overview, campaigns, assets, insights, and guide screens</span>
                </div>
                <div>
                    <code>src/components/app/</code>
                    <span>Shared app shell and workflow dialogs</span>
                </div>
                <div>
                    <code>src/components/ui/</code>
                    <span>Reusable page headings, status chips, metrics, and top button</span>
                </div>
            </div>
            <div className="guide-flow">
                <span>Demo data</span>
                <FiArrowRight />
                <span>Page filters</span>
                <FiArrowRight />
                <span>Visible grid or chart</span>
                <FiArrowRight />
                <span>In-memory update</span>
            </div>
        </section>

        <section className="guide-section" id="limits">
            <div className="guide-section-heading">
                <span className="guide-section-icon tone-orange">
                    <FiShield />
                </span>
                <div>
                    <span className="eyebrow">What this demo does and does not do</span>
                    <Typography component="h2" variant="h2">
                        Demo boundaries
                    </Typography>
                </div>
            </div>
            <div className="limits-grid">
                <Card className="limit-card">
                    <CardContent>
                        <Chip label="Included" color="success" size="small" />
                        <List dense>
                            <ListItem>
                                <ListItemText primary="Campaign and asset examples" />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="In-memory edits and status updates" />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Search, filters, charts, and table interactions" />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Responsive layouts and accessible labels" />
                            </ListItem>
                        </List>
                    </CardContent>
                </Card>
                <Card className="limit-card">
                    <CardContent>
                        <Chip label="Not connected" size="small" />
                        <List dense>
                            <ListItem>
                                <ListItemText primary="No sign-in, server, database, or shared live state" />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="No actual asset upload or file storage" />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="No publishing to social or campaign channels" />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Edits reset when the page is refreshed" />
                            </ListItem>
                        </List>
                    </CardContent>
                </Card>
            </div>
            <Alert severity="info" variant="outlined">
                The metrics and artwork are illustrative sample content. The app demonstrates
                interface patterns, not a real campaign reporting service.
            </Alert>
        </section>
        <Divider />
        <Box className="guide-bottom-action">
            <Typography color="text.secondary">
                Ready to explore? Start with the campaign queue or browse the asset library.
            </Typography>
            <div>
                <Button component={NavLink} to="/campaigns" variant="outlined">
                    Open campaigns
                </Button>
                <Button component={NavLink} to="/assets" variant="contained">
                    Browse assets
                </Button>
            </div>
        </Box>
    </div>
);

export default ProjectGuidePage;
