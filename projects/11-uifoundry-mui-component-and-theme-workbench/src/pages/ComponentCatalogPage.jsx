// ComponentCatalogPage.jsx: Searches the catalog and links a URL-backed choice to its example.
import { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useSearchParams } from "react-router-dom";
import { Button, Chip, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import { FiArrowUpRight, FiBox, FiSearch } from "react-icons/fi";

import ComponentPreview from "../components/catalog/ComponentPreview.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import { catalogItems, componentFamilies } from "../data/componentCatalog.js";

const extraFamilies = ["Base UI recipes", "MUI X", "MUI Lab"];
const filters = ["All", ...componentFamilies.map(({ id }) => id), ...extraFamilies];

const ComponentCatalogPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [query, setQuery] = useState("");
    const [activeFamily, setActiveFamily] = useState("All");
    const selectedItemId = searchParams.get("item") ?? "button";
    const catalogListRef = useRef(null);
    const selectedItemRef = useRef(null);

    const matchingItems = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        return catalogItems.filter((item) => {
            const matchesFamily = activeFamily === "All" || item.family === activeFamily;
            const searchableText = `${item.name} ${item.family} ${item.summary} ${item.packageName}`.toLowerCase();

            return matchesFamily && (!normalizedQuery || searchableText.includes(normalizedQuery));
        });
    }, [activeFamily, query]);

    const selectedItem = catalogItems.find(({ id }) => id === selectedItemId) ?? catalogItems[0];

    useEffect(() => {
        const hasValidSelection = catalogItems.some(({ id }) => id === selectedItemId);

        if (!searchParams.has("item") || !hasValidSelection) {
            const nextParams = new URLSearchParams(searchParams);
            nextParams.set("item", catalogItems[0].id);
            setSearchParams(nextParams, { replace: true });
        }
    }, [searchParams, selectedItemId, setSearchParams]);

    useEffect(() => {
        const selectedItemIsVisible = matchingItems.some(({ id }) => id === selectedItem.id);

        if (matchingItems.length > 0 && !selectedItemIsVisible) {
            const nextParams = new URLSearchParams(searchParams);
            nextParams.set("item", matchingItems[0].id);
            setSearchParams(nextParams, { replace: true });
        }
    }, [matchingItems, searchParams, selectedItem.id, setSearchParams]);

    useEffect(() => {
        const catalogList = catalogListRef.current;
        const selectedElement = selectedItemRef.current;

        if (catalogList && selectedElement) {
            const listBounds = catalogList.getBoundingClientRect();
            const itemBounds = selectedElement.getBoundingClientRect();

            if (itemBounds.top < listBounds.top || itemBounds.bottom > listBounds.bottom) {
                catalogList.scrollTo({
                    top: catalogList.scrollTop + itemBounds.top - listBounds.top,
                    behavior: "instant",
                });
            }
        }
    }, [selectedItem.id]);

    const selectItem = (itemId) => {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.set("item", itemId);
        setSearchParams(nextParams);
    };

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="MUI reference"
                title="Component catalog"
                description="Find a component, learn the few props that drive its example, and try its behavior in place."
                icon={FiBox}
                action={<Chip label={`${catalogItems.length} catalog entries`} color="primary" variant="outlined" />}
            />

            <section className="catalog-layout" aria-label="Material UI component catalog">
                <Paper className="catalog-browser" variant="outlined">
                    <div className="catalog-browser-heading">
                        <div>
                            <Typography component="h2" variant="h3">Browse components</Typography>
                            <Typography variant="body2" color="text.secondary">Search by name, family, or package.</Typography>
                        </div>
                        <span className="catalog-total">{matchingItems.length}</span>
                    </div>

                    <TextField
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search the catalog"
                        aria-label="Search the component catalog"
                        size="small"
                        fullWidth
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <FiSearch className="search-icon" aria-hidden="true" />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <div className="family-filters" aria-label="Filter component family">
                        {filters.map((family) => (
                            <button
                                key={family}
                                type="button"
                                className={`family-filter${activeFamily === family ? " is-active" : ""}`}
                                onClick={() => setActiveFamily(family)}
                                aria-pressed={activeFamily === family}
                            >
                                {family}
                            </button>
                        ))}
                    </div>

                    <div ref={catalogListRef} className="catalog-list" role="list" aria-label="Components">
                        {matchingItems.length ? matchingItems.map((item) => {
                            const isSelected = item.id === selectedItem.id;

                            return (
                                <button
                                    key={item.id}
                                    ref={isSelected ? selectedItemRef : null}
                                    type="button"
                                    role="listitem"
                                    data-title={`View ${item.name}`}
                                    className={`catalog-item${isSelected ? " is-selected" : ""}`}
                                    onClick={() => selectItem(item.id)}
                                    aria-current={isSelected ? "true" : undefined}
                                >
                                    <span className="catalog-item-mark"><FiBox aria-hidden="true" /></span>
                                    <span className="catalog-item-copy">
                                        <strong>{item.name}</strong>
                                        <small>{item.family}</small>
                                    </span>
                                    <span className={`catalog-kind kind-${item.kind ?? "reference"}`}>{item.kind === "core" ? "Core" : item.kind ?? "Reference"}</span>
                                </button>
                            );
                        }) : (
                            <div className="catalog-empty">
                                <Typography fontWeight={600}>No matching components</Typography>
                                <Typography variant="body2" color="text.secondary">Change the search or choose another family.</Typography>
                            </div>
                        )}
                    </div>
                </Paper>

                <Paper className="catalog-detail" variant="outlined" aria-live="polite">
                    <div className="detail-heading">
                        <div>
                            <div className="detail-family-line">
                                <span className="eyebrow">{selectedItem.family}</span>
                                <Chip label={selectedItem.status} size="small" variant="outlined" />
                            </div>
                            <Typography component="h2" variant="h2">{selectedItem.name}</Typography>
                        </div>
                        <span className="detail-icon"><FiBox aria-hidden="true" /></span>
                    </div>

                    <Typography className="detail-summary">{selectedItem.summary}</Typography>

                    <div className="detail-grid">
                        <div className="detail-section">
                            <span className="section-label">Package</span>
                            <code className="package-label">{selectedItem.packageName}</code>
                        </div>
                        <div className="detail-section">
                            <span className="section-label">Props to notice</span>
                            <div className="prop-list">
                                {selectedItem.props.split(", ").map((prop) => <code key={prop}>{prop}</code>)}
                            </div>
                        </div>
                    </div>

                    <ComponentPreview key={selectedItem.id} item={selectedItem} />

                    <div className="detail-bottom-grid">
                        <section className="code-example">
                            <span className="section-label">Complete usage example</span>
                            <pre><code>{selectedItem.example}</code></pre>
                        </section>
                        {selectedItem.projectUrl ? (
                            <section className="related-example">
                                <span className="section-label">Project README and live link</span>
                                <Typography variant="body2">Open the project notes for its real workflow, screenshots, and live site details.</Typography>
                                <a href={selectedItem.projectUrl} target="_blank" rel="noreferrer" data-title="Open project example">
                                    Open project example <FiArrowUpRight aria-hidden="true" />
                                </a>
                            </section>
                        ) : selectedItem.kind === "recipe" ? (
                            <section className="related-example">
                                <span className="section-label">Companion project</span>
                                <Typography variant="body2">The Base UI recipes are covered separately in project 12.</Typography>
                                <a href="https://github.com/a2rp/material-ui/blob/main/projects/12-base-ui-accessible-operations-workbench/readme.txt" target="_blank" rel="noreferrer" data-title="Open the Base UI project brief">
                                    Open the Base UI project brief <FiArrowUpRight aria-hidden="true" />
                                </a>
                            </section>
                        ) : (
                            <section className="related-example">
                                <span className="section-label">Why this example matters</span>
                                <Typography variant="body2">The preview shows the component's main job and the states most teams need first. The official page below covers the full API.</Typography>
                            </section>
                        )}
                    </div>

                    <div className="official-link-row">
                        <Button
                            component="a"
                            href={selectedItem.docsUrl}
                            target="_blank"
                            rel="noreferrer"
                            variant="text"
                            endIcon={<FiArrowUpRight />}
                            data-title={`Open official ${selectedItem.name} docs`}
                        >
                            Official API documentation
                        </Button>
                    </div>
                </Paper>
            </section>

            <Paper className="catalog-note" variant="outlined">
                <span className="note-symbol"><FiSearch aria-hidden="true" /></span>
                <div>
                    <Typography fontWeight={650}>Selection stays in the URL</Typography>
                    <Typography variant="body2" color="text.secondary">A selected component is stored in the <code>?item=</code> query parameter, restored when the page opens again, highlighted in the catalog, and brought into view.</Typography>
                </div>
                <Button component={NavLink} to="/guide" variant="text" endIcon={<FiArrowUpRight />}>How to use this catalog</Button>
            </Paper>
        </div>
    );
};

export default ComponentCatalogPage;
