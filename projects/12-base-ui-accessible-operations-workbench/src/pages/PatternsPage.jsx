// PatternsPage.jsx: Offers searchable component examples with URL-backed selection.
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Field } from "@base-ui/react/field";
import { Input } from "@base-ui/react/input";
import { FiArrowUpRight, FiBox, FiSearch } from "react-icons/fi";

import PageHeading from "../components/ui/PageHeading.jsx";
import PatternPreview from "../components/patterns/PatternPreview.jsx";
import {
  componentCatalog,
  componentFamilies,
  previewComponentCount,
  stableComponentCount,
} from "../data/componentCatalog.js";

const PatternsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchText, setSearchText] = useState("");
  const [activeFamily, setActiveFamily] = useState("all");
  const listRef = useRef(null);
  const selectedId = searchParams.get("item") || componentCatalog[0].id;
  const selectedItem =
    componentCatalog.find((item) => item.id === selectedId) ||
    componentCatalog[0];

  const visibleItems = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return componentCatalog.filter((item) => {
      const matchesFamily =
        activeFamily === "all" || item.family === activeFamily;
      const matchesText =
        !query ||
        `${item.label} ${item.summary} ${item.api}`
          .toLowerCase()
          .includes(query);
      return matchesFamily && matchesText;
    });
  }, [activeFamily, searchText]);

  useEffect(() => {
    if (!searchParams.has("item")) {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          next.set("item", componentCatalog[0].id);
          return next;
        },
        { replace: true },
      );
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const list = listRef.current;
    const selected = list?.querySelector(
      `[data-component-id="${selectedItem.id}"]`,
    );
    if (list && selected) {
      const listTop = list.getBoundingClientRect().top;
      const selectedTop = selected.getBoundingClientRect().top;
      if (selectedTop < listTop || selectedTop > listTop + list.clientHeight) {
        list.scrollTop += selectedTop - listTop - list.clientHeight / 3;
      }
    }
  }, [selectedItem.id, activeFamily, searchText]);

  const selectItem = (item) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.set("item", item.id);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };

  return (
    <div className="page-stack patterns-page">
      <PageHeading
        eyebrow="Component reference"
        title="Base UI pattern library"
        description="Try the stable building blocks used across the workbench and see how each one is composed."
        icon={FiBox}
      />

      <section className="catalog-summary" aria-label="Catalog coverage">
        <div>
          <strong>{stableComponentCount}</strong>
          <span>stable components with live examples</span>
        </div>
        <div>
          <strong>{previewComponentCount}</strong>
          <span>preview components clearly marked</span>
        </div>
        <a
          href="https://base-ui.com/react/components"
          target="_blank"
          rel="noreferrer"
        >
          Official component catalog <FiArrowUpRight aria-hidden="true" />
        </a>
      </section>

      <section className="catalog-workspace" aria-label="Component examples">
        <aside
          className="catalog-browser panel"
          aria-label="Choose a component"
        >
          <div className="catalog-browser-heading">
            <div>
              <h2>Browse components</h2>
              <p>{visibleItems.length} results</p>
            </div>
          </div>
          <Field.Root className="field-control catalog-search-field">
            <Field.Label className="field-label">
              Search component examples
            </Field.Label>
            <div className="search-input-wrap">
              <FiSearch aria-hidden="true" />
              <Input
                className="text-input"
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search by name or API"
              />
            </div>
          </Field.Root>
          <div className="catalog-filters" aria-label="Filter component group">
            <button
              type="button"
              className={
                activeFamily === "all"
                  ? "catalog-filter is-active"
                  : "catalog-filter"
              }
              aria-pressed={activeFamily === "all"}
              onClick={() => setActiveFamily("all")}
            >
              All
            </button>
            {componentFamilies.map((family) => (
              <button
                type="button"
                className={
                  activeFamily === family.id
                    ? "catalog-filter is-active"
                    : "catalog-filter"
                }
                aria-pressed={activeFamily === family.id}
                key={family.id}
                onClick={() => setActiveFamily(family.id)}
              >
                {family.label}
              </button>
            ))}
          </div>
          <div
            className="catalog-list"
            ref={listRef}
            aria-label="Base UI components"
          >
            {visibleItems.length ? (
              visibleItems.map((item) => (
                <button
                  type="button"
                  data-component-id={item.id}
                  aria-current={
                    selectedItem.id === item.id ? "true" : undefined
                  }
                  className={
                    selectedItem.id === item.id
                      ? "catalog-item is-selected"
                      : "catalog-item"
                  }
                  key={item.id}
                  onClick={() => selectItem(item)}
                >
                  <span className="catalog-item-icon">
                    <FiBox aria-hidden="true" />
                  </span>
                  <span className="catalog-item-copy">
                    <strong>{item.label}</strong>
                    <small>{item.family}</small>
                  </span>
                  <span
                    className={
                      item.preview
                        ? "catalog-status status-preview"
                        : "catalog-status"
                    }
                  >
                    {item.preview ? "Preview" : "Stable"}
                  </span>
                </button>
              ))
            ) : (
              <p className="empty-state">No component matches this search.</p>
            )}
          </div>
        </aside>

        <article className="catalog-detail panel" aria-live="polite">
          <div className="catalog-detail-heading">
            <div className="catalog-detail-title">
              <span className="catalog-detail-icon">
                <FiBox aria-hidden="true" />
              </span>
              <div>
                <div className="eyebrow">{selectedItem.family}</div>
                <h2>{selectedItem.label}</h2>
              </div>
              <span
                className={
                  selectedItem.preview
                    ? "catalog-status status-preview"
                    : "catalog-status"
                }
              >
                {selectedItem.preview ? "Preview" : "Stable"}
              </span>
            </div>
            <p>{selectedItem.summary}</p>
          </div>

          <div className="catalog-demo">
            <div className="catalog-demo-heading">
              <div>
                <span className="eyebrow">Live example</span>
                <h3>Try the interaction</h3>
              </div>
              <span className="demo-keyboard-note">
                Keyboard support follows the widget pattern
              </span>
            </div>
            <PatternPreview item={selectedItem} />
          </div>

          <div className="catalog-api-grid">
            <section>
              <h3>Useful API</h3>
              <p>
                <code>{selectedItem.api}</code>
              </p>
            </section>
            <section>
              <h3>Parts used</h3>
              <p>{selectedItem.parts}</p>
            </section>
          </div>
          <a
            className="button button-secondary catalog-doc-link"
            href={selectedItem.docs}
            target="_blank"
            rel="noreferrer"
          >
            Read the official {selectedItem.label} docs{" "}
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </article>
      </section>
    </div>
  );
};

export default PatternsPage;
