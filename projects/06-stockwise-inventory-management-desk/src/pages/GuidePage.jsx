// File: GuidePage.jsx
// Purpose: Explain Stockwise's purpose, inventory workflows, MUI components, React functions, and demo limits.

import { Paper, Typography } from "@mui/material";
import { FiBookOpen, FiCode, FiLayers, FiPackage, FiUsers } from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";

const guideSections = [
    { id: "about", label: "ABOUT THIS PROJECT" },
    { id: "workflows", label: "INVENTORY WORKFLOWS" },
    { id: "mui", label: "MATERIAL UI" },
    { id: "react", label: "REACT AND ROUTING" },
    { id: "structure", label: "SOURCE STRUCTURE" },
    { id: "limits", label: "DEMO LIMITS" },
];

const GuidePage = () => (
    <div className="page-stack guide-page">
        <PageIntro
            eyebrow="Learn the app"
            title="Project guide"
            description="A beginner-friendly tour of the inventory desk and the tools used to build it."
            icon={FiBookOpen}
        />

        <Paper className="guide-toc">
            <Typography component="h2">On this page</Typography>
            <nav aria-label="Project guide sections">
                {guideSections.map(({ id, label }) => (
                    <a key={id} href={`#${id}`} data-title={`Jump to ${label.toLowerCase()}`}>
                        {label}
                    </a>
                ))}
            </nav>
        </Paper>

        <section id="about" className="guide-section">
            <div className="guide-section__heading">
                <span className="guide-section__icon"><FiPackage aria-hidden="true" /></span>
                <div>
                    <Typography component="p" className="eyebrow">ABOUT THIS PROJECT</Typography>
                    <Typography component="h2">What Stockwise is for</Typography>
                </div>
            </div>
            <Paper className="guide-card guide-card--intro">
                <Typography component="h3">A clear stockroom view for a small supply business</Typography>
                <Typography>
                    Stockwise is an inventory desk for a small team that needs to know what products it has,
                    where they are stored, and which items are close to running out. The app brings item details,
                    quantities, reorder points, and estimated stock value into one place so a team member can
                    spot a gap before it interrupts day-to-day work.
                </Typography>
                <Typography>
                    The project demonstrates a practical catalog workflow: scan the overview, find an item,
                    update its record or receive more stock, then confirm before removing a record. It uses
                    fictional sample data and keeps edits in browser memory for the current session.
                </Typography>
                <div className="guide-callout">
                    <FiUsers aria-hidden="true" />
                    <p><strong>Who it is for:</strong> a small stockroom or local supply shop that wants a simple view of inventory health without a full enterprise resource planning system.</p>
                </div>
            </Paper>
        </section>

        <section id="workflows" className="guide-section">
            <div className="guide-section__heading">
                <span className="guide-section__icon"><FiLayers aria-hidden="true" /></span>
                <div>
                    <Typography component="p" className="eyebrow">INVENTORY WORKFLOWS</Typography>
                    <Typography component="h2">How the pages work</Typography>
                </div>
            </div>
            <div className="guide-workflow-grid">
                <Paper className="guide-card">
                    <span className="guide-card__step">01</span>
                    <Typography component="h3">Overview</Typography>
                    <Typography>
                        Summary cards count catalog items and units, show estimated stock value, and highlight
                        items at or below their reorder point. The attention list puts empty and low quantities
                        first. Selecting the attention card opens Inventory with the low-stock filter in the URL.
                    </Typography>
                </Paper>
                <Paper className="guide-card">
                    <span className="guide-card__step">02</span>
                    <Typography component="h3">Find and update stock</Typography>
                    <Typography>
                        Inventory search checks item name, SKU, category, and storage location. Status and
                        category menus narrow the table. Add and edit dialogs collect the same item fields,
                        while Restock adds received units to the current quantity.
                    </Typography>
                </Paper>
                <Paper className="guide-card">
                    <span className="guide-card__step">03</span>
                    <Typography component="h3">Remove with care</Typography>
                    <Typography>
                        The remove action first opens a confirmation dialog with the selected item name. Cancel
                        leaves the item alone; Remove item deletes it from the in-memory list and updates the
                        overview totals.
                    </Typography>
                </Paper>
            </div>
        </section>

        <section id="mui" className="guide-section">
            <div className="guide-section__heading">
                <span className="guide-section__icon"><FiPackage aria-hidden="true" /></span>
                <div>
                    <Typography component="p" className="eyebrow">MATERIAL UI</Typography>
                    <Typography component="h2">MUI components in the interface</Typography>
                </div>
            </div>
            <Paper className="guide-card">
                <Typography>
                    Stockwise uses the free Material UI Core package. There are no MUI X, Pro, or Premium
                    components in this project.
                </Typography>
                <div className="guide-tech-list">
                    <div><strong>CssBaseline, Box, and Typography</strong><span><code>src/main.jsx</code> applies a consistent reset. The app shell and page sections use Box, while Typography keeps page headings, labels, and descriptions consistent.</span></div>
                    <div><strong>Paper and Card</strong><span><code>OverviewPage.jsx</code> groups stock summaries and attention lists into panels. <code>InventoryPage.jsx</code> places search and results on a clear surface.</span></div>
                    <div><strong>TextField and MenuItem</strong><span><code>InventoryPage.jsx</code> uses a search input and status/category filters. <code>InventoryItemDialog.jsx</code> uses fields for item details and a category menu.</span></div>
                    <div><strong>Dialog and DialogActions</strong><span><code>InventoryItemDialog.jsx</code>, <code>RestockDialog.jsx</code>, and <code>ConfirmDeleteDialog.jsx</code> keep focused add, receive, edit, and remove tasks in small dialogs. Each disables scroll locking so opening a dialog does not hide the page scrollbar.</span></div>
                    <div><strong>Table, Chip, and LinearProgress</strong><span><code>InventoryPage.jsx</code> displays item rows and status chips. <code>OverviewPage.jsx</code> uses progress bars to compare current stock with reorder points.</span></div>
                    <div><strong>Button, IconButton, Snackbar, Alert, and CircularProgress</strong><span>Buttons perform clear actions. Icon-only table controls have accessible names and CSS <code>::after</code> tooltips. Snackbar and Alert confirm saved changes. CircularProgress is the small route-loading indicator.</span></div>
                </div>
                <div className="guide-callout">
                    <FiCode aria-hidden="true" />
                    <p><strong>Dropdown behavior:</strong> each MUI TextField select passes <code>MenuProps.disableScrollLock</code> through <code>slotProps.select</code>. This keeps the body scrollbar and layout in place when a menu opens.</p>
                </div>
            </Paper>
        </section>

        <section id="react" className="guide-section">
            <div className="guide-section__heading">
                <span className="guide-section__icon"><FiCode aria-hidden="true" /></span>
                <div>
                    <Typography component="p" className="eyebrow">REACT AND ROUTING</Typography>
                    <Typography component="h2">The React functions behind the workflows</Typography>
                </div>
            </div>
            <Paper className="guide-card">
                <div className="guide-tech-list">
                    <div><strong><code>useState</code> keeps editable demo data</strong><span><code>src/hooks/useInventoryState.js</code> owns the inventory list. Add, edit, restock, and remove handlers update that list, so every route sees the same current records.</span></div>
                    <div><strong><code>useMemo</code> derives totals and filtered rows</strong><span>The same hook calculates summary counts from the item list. <code>InventoryPage.jsx</code> memoizes search and filter results so displayed rows follow the current controls.</span></div>
                    <div><strong><code>useEffect</code> subscribes to page scrolling</strong><span><code>ScrollToTopButton.jsx</code> listens for page scroll and removes its listener when the component leaves the page. The item and restock dialogs use a changing React <code>key</code> to start with the right form values when they open.</span></div>
                    <div><strong>React Router keeps the app navigable</strong><span><code>BrowserRouter</code> starts routing in <code>main.jsx</code>. <code>Routes</code> and <code>Route</code> select a page. <code>NavLink</code> marks active navigation. <code>lazy</code> and <code>Suspense</code> load pages when visited, and the boundary is keyed by pathname so loading resets after navigation.</span></div>
                    <div><strong><code>useSearchParams</code> preserves the attention filter</strong><span>When someone opens the low-stock list, <code>InventoryPage.jsx</code> writes <code>?status=low</code> to the address. The page reads it on load, so the selected filter can be copied or refreshed.</span></div>
                    <div><strong>Small helper functions keep rules in one place</strong><span><code>src/utils/inventoryHelpers.js</code> decides stock status, formats rupees, and totals units and value. The overview and inventory table use the same stock rule.</span></div>
                    <div><strong>React Icons, Vite, and ESLint support the project</strong><span>React Icons add familiar symbols to the navigation and actions. Vite runs the local server and creates the production build. ESLint checks source code with <code>npm run lint</code>.</span></div>
                </div>
            </Paper>
        </section>

        <section id="structure" className="guide-section">
            <div className="guide-section__heading">
                <span className="guide-section__icon"><FiLayers aria-hidden="true" /></span>
                <div>
                    <Typography component="p" className="eyebrow">SOURCE STRUCTURE</Typography>
                    <Typography component="h2">Where to look in the project</Typography>
                </div>
            </div>
            <Paper className="guide-card source-map">
                <p><code>src/App.jsx</code> creates shared inventory state and the app shell.</p>
                <p><code>src/AppRoutes.jsx</code> lists the lazy-loaded routes.</p>
                <p><code>src/components/app/</code> contains the shared layout, footer, and inventory dialogs.</p>
                <p><code>src/components/ui/</code> contains reusable page headings, status chips, and the loading and scroll controls.</p>
                <p><code>src/data/stockItems.js</code> contains the fictional starting inventory.</p>
                <p><code>src/hooks/useInventoryState.js</code> owns inventory updates and summary values.</p>
                <p><code>src/pages/</code> contains the Overview, Inventory, Guide, and not-found routes.</p>
                <p><code>src/utils/inventoryHelpers.js</code> contains shared stock and currency calculations.</p>
                <p><code>src/components/app/app.css</code> styles the workspace, pages, dialogs, and responsive layout.</p>
            </Paper>
        </section>

        <section id="limits" className="guide-section">
            <div className="guide-section__heading">
                <span className="guide-section__icon"><FiBookOpen aria-hidden="true" /></span>
                <div>
                    <Typography component="p" className="eyebrow">DEMO LIMITS</Typography>
                    <Typography component="h2">What this project does not store</Typography>
                </div>
            </div>
            <Paper className="guide-card guide-card--limits">
                <Typography>
                    This is a frontend demonstration, not a connected inventory service. Sample records are
                    fictional. Changes stay in React state and reset when the page is refreshed. The stock value
                    is a simple quantity multiplied by a sample unit cost. There are no suppliers, purchase
                    orders, user accounts, audit history, or backend database in this project.
                </Typography>
            </Paper>
        </section>
    </div>
);

export default GuidePage;
