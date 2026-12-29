// ProjectGuidePage.jsx: Explains the product, Base UI patterns, and source structure.
import {
  FiBookOpen,
  FiCheckCircle,
  FiCode,
  FiCompass,
  FiLayers,
  FiShield,
} from "react-icons/fi";

import PageHeading from "../components/ui/PageHeading.jsx";
import {
  componentCatalog,
  componentFamilies,
} from "../data/componentCatalog.js";

const guideLinks = [
  { id: "about", label: "About this project" },
  { id: "workflows", label: "Workflows" },
  { id: "base-ui", label: "How Base UI works" },
  { id: "components", label: "Component coverage" },
  { id: "accessibility", label: "Accessibility and overlays" },
  { id: "utilities", label: "Utilities" },
  { id: "architecture", label: "App structure" },
  { id: "limits", label: "Demo limits" },
];

const ProjectGuidePage = () => {
  const groupedComponents = componentFamilies.map((family) => ({
    ...family,
    items: componentCatalog.filter((item) => item.family === family.id),
  }));

  return (
    <div className="page-stack guide-page">
      <PageHeading
        eyebrow="Project guide / About"
        title="A practical guide to the workbench"
        description="QueuePoint is a small internal request desk. It helps a team capture work, assign an owner, review progress, and learn how accessible unstyled UI pieces fit together."
        icon={FiBookOpen}
      />

      <section className="guide-intro panel" id="about">
        <div className="guide-intro-icon">
          <FiCompass aria-hidden="true" />
        </div>
        <div>
          <span className="eyebrow">What this project solves</span>
          <h2>One clear place for small team requests</h2>
          <p>
            Teams often track equipment, workplace, or operations tasks across
            notes and messages. QueuePoint demonstrates a simple queue where
            each request has a useful title, a team, an owner, and a visible
            status. The component gallery then shows the building blocks that
            make the forms and controls work.
          </p>
        </div>
      </section>

      <nav className="guide-toc panel" aria-label="On this page">
        <strong>On this page</strong>
        <div>
          {guideLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="guide-section panel" id="workflows">
        <SectionTitle
          icon={FiLayers}
          eyebrow="Product behavior"
          title="Workflows in the app"
        />
        <div className="guide-card-grid">
          <GuideCard
            number="01"
            title="Overview"
            text="Shows open requests, items waiting for review, work in progress, and completed work. Each total links to its matching request filter."
          />
          <GuideCard
            number="02"
            title="Requests"
            text="Search the queue, filter by status, open a request by its URL, update its owner, or mark it complete."
          />
          <GuideCard
            number="03"
            title="Intake and preferences"
            text="Create a request with labels and validation. Adjust notices, compact rows, start time, row spacing, and text direction."
          />
          <GuideCard
            number="04"
            title="Pattern library"
            text="Search Base UI components by name, family, or API. Each selection is stored in the item query parameter so a direct link opens the same example."
          />
        </div>
        <p className="guide-note">
          The preference controls are real and update the in-memory app state. A
          refresh resets the demo data and settings.
        </p>
      </section>

      <section className="guide-section panel" id="base-ui">
        <SectionTitle
          icon={FiCode}
          eyebrow="Headless component model"
          title="How Base UI works"
        />
        <p>
          Base UI is MUI's separate unstyled component library. It provides
          interaction behavior and accessible structure while the app supplies
          the visual design in its own CSS. It is not the{" "}
          <code>@mui/material</code> package, and this project does not use
          Material UI components.
        </p>
        <div className="guide-concept-grid">
          <GuideConcept
            title="Compose component parts"
            text="A Select is built from parts such as Root, Trigger, Value, Portal, Positioner, Popup, List, and Item. Each part has one clear job, so the markup can match the task."
          />
          <GuideConcept
            title="Choose controlled or default state"
            text="Use defaultValue when the component can own a starting value. Use value and an onValueChange handler when another part of the app must read or update the state."
          />
          <GuideConcept
            title="Render a different element"
            text="The render prop lets a Base UI control provide its behavior to another element. The overview uses Button render with React Router NavLink so the action looks like a button and navigates like a link."
          />
          <GuideConcept
            title="Style state, not guesses"
            text="Base UI exposes state through data attributes such as data-disabled or data-open. CSS can style those states directly. Some positioners also expose CSS variables for popup dimensions and transform origins."
          />
        </div>
        <pre className="guide-code">
          <code>{`<Select.Root value={team} onValueChange={setTeam} modal={false}>
  <Select.Trigger className="select-trigger" aria-label="Request team">
    <Select.Value />
  </Select.Trigger>
  <Select.Portal>
    <Select.Positioner>
      <Select.Popup><Select.List>{/* Select.Item parts */}</Select.List></Select.Popup>
    </Select.Positioner>
  </Select.Portal>
</Select.Root>`}</code>
        </pre>
        <p>
          Here, React owns the selected value. The Root coordinates behavior,
          the Trigger is the focusable control, and the popup parts describe the
          options. The <code>modal={"false"}</code> setting keeps page scrolling
          available while this non-modal list is open.
        </p>
        <div className="guide-concept-grid">
          <GuideConcept
            title="State-aware className"
            text="A part can receive a className function. Its argument contains state such as disabled, open, or highlighted, so a reusable style can respond to the actual interaction state."
          />
          <GuideConcept
            title="Data attributes and CSS variables"
            text="Parts expose attributes such as data-open, data-disabled, and data-highlighted. Positioned popups can expose measurements such as --anchor-width and --available-height, which CSS can use without measuring the DOM again."
          />
        </div>
        <pre className="guide-code">
          <code>{`<Menu.Popup className={(state) =>
  state.open ? "menu-popup is-open" : "menu-popup"
} />

.menu-popup[data-open] {
  transform-origin: var(--transform-origin);
}`}</code>
        </pre>
      </section>

      <section className="guide-section panel" id="components">
        <SectionTitle
          icon={FiCheckCircle}
          eyebrow="Coverage checklist"
          title="Component examples in this app"
        />
        <p>
          Every stable catalog entry has an example that can be opened and
          tried. The three preview entries are marked clearly and are kept out
          of the request workflow.
        </p>
        <div className="coverage-groups">
          {groupedComponents.map((family) => (
            <article className="coverage-group" key={family.id}>
              <div className="coverage-heading">
                <div>
                  <h3>{family.label}</h3>
                  <p>{family.description}</p>
                </div>
                <span>
                  {family.items.filter((item) => !item.preview).length} stable
                </span>
              </div>
              <div className="coverage-chip-list">
                {family.items.map((item) => (
                  <span
                    className={
                      item.preview
                        ? "coverage-chip is-preview"
                        : "coverage-chip"
                    }
                    key={item.id}
                  >
                    {item.label}
                    {item.preview ? " / Preview" : ""}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="guide-section panel" id="accessibility">
        <SectionTitle
          icon={FiShield}
          eyebrow="Inclusive behavior"
          title="Accessibility and overlays"
        />
        <div className="guide-two-column">
          <div>
            <h3>Names and validation</h3>
            <p>
              Inputs have visible labels, descriptions, and required-field
              feedback. Choice sets have group labels. Search inputs use{" "}
              <code>type="search"</code>. Icon-only controls have accessible
              names, and disabled actions use the component's disabled state.
            </p>
            <h3>Keyboard behavior</h3>
            <p>
              Base UI handles the keyboard pattern for each widget. Menus and
              list selection use their own arrow-key navigation; tabs use a
              roving focus pattern; native text inputs keep normal text editing.
              The demo does not replace every interaction with one generic
              keyboard handler.
            </p>
          </div>
          <div>
            <h3>Focus and popup placement</h3>
            <p>
              Dialogs and drawers use focus trapping and return focus when
              dismissed. Menus, Select, and Popover are non-modal so they do not
              lock the document scroll or add body padding. Popups render
              through portals and use a high stacking layer so they can escape
              clipped panels.
            </p>
            <h3>Reduced motion and focus visibility</h3>
            <p>
              The stylesheet includes visible keyboard focus and reduced-motion
              handling. It keeps popup opening and closing compact and does not
              animate the page layout.
            </p>
          </div>
        </div>
      </section>

      <section className="guide-section panel" id="utilities">
        <SectionTitle
          icon={FiCode}
          eyebrow="Supporting APIs"
          title="Utilities and composition helpers"
        />
        <dl className="utility-list">
          <div>
            <dt>DirectionProvider</dt>
            <dd>
              Used by the preferences page. Choosing left-to-right or
              right-to-left updates both the document direction and the provider
              context used by Base UI controls.
            </dd>
          </div>
          <div>
            <dt>mergeProps</dt>
            <dd>
              Base UI helper for combining props from multiple sources while
              preserving event handlers and refs. It is useful when building a
              reusable wrapper that adds behavior to a Base UI part. This
              project uses component composition directly, so it does not need a
              custom prop-merging wrapper.
            </dd>
          </div>
          <div>
            <dt>useRender</dt>
            <dd>
              Base UI hook behind render-prop composition. It helps a custom
              component apply Base UI state and props to a chosen element. The
              app uses the public render prop on Button and NavLink rather than
              writing another wrapper.
            </dd>
          </div>
          <div>
            <dt>CSPProvider</dt>
            <dd>
              Provides a nonce to styles that Base UI injects when strict
              Content Security Policy rules require one. This static Vite demo
              has no configured nonce-based policy, so adding the provider would
              not solve a real need here.
            </dd>
          </div>
        </dl>
      </section>

      <section className="guide-section panel" id="architecture">
        <SectionTitle
          icon={FiLayers}
          eyebrow="Implementation map"
          title="App structure and technology"
        />
        <div className="route-table-wrap">
          <table className="guide-table">
            <thead>
              <tr>
                <th>Route or file</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>/</code>
                </td>
                <td>Request totals, recent work, and workflow links.</td>
              </tr>
              <tr>
                <td>
                  <code>/requests</code>
                </td>
                <td>
                  Searchable queue, status filter, assignment menu, and review
                  dialog.
                </td>
              </tr>
              <tr>
                <td>
                  <code>/preferences</code>
                </td>
                <td>Request intake form and live preference controls.</td>
              </tr>
              <tr>
                <td>
                  <code>/patterns?item=select</code>
                </td>
                <td>Component catalog and URL-restored live preview.</td>
              </tr>
              <tr>
                <td>
                  <code>/guide</code>
                </td>
                <td>This product and implementation guide.</td>
              </tr>
              <tr>
                <td>
                  <code>src/AppRoutes.jsx</code>
                </td>
                <td>Lazy routes and page scroll reset on navigation.</td>
              </tr>
              <tr>
                <td>
                  <code>src/data/</code>
                </td>
                <td>Fictional request records and catalog metadata.</td>
              </tr>
              <tr>
                <td>
                  <code>src/components/patterns/</code>
                </td>
                <td>Live examples grouped by component purpose.</td>
              </tr>
              <tr>
                <td>
                  <code>src/index.css</code>
                </td>
                <td>
                  App layout, Base UI part styles, responsive rules, and focus
                  states.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="guide-note">
          Technology used: React, Vite, React Router, Base UI, React Icons,
          plain CSS, and ESLint. Base UI is the only component library.
        </p>
      </section>

      <section className="guide-section panel" id="limits">
        <SectionTitle
          icon={FiCompass}
          eyebrow="Scope"
          title="Demo limits and local commands"
        />
        <p>
          All names and request records are fictional. There is no sign-in,
          server, email delivery, external integration, or permanent storage.
          State changes are local and reset after a refresh.
        </p>
        <div className="guide-command-grid">
          <code>npm install</code>
          <span>Install project packages.</span>
          <code>npm run dev</code>
          <span>Start the local development server.</span>
          <code>npm run lint</code>
          <span>Check source code with ESLint.</span>
          <code>npm run build</code>
          <span>Create the production build.</span>
        </div>
      </section>
    </div>
  );
};

const SectionTitle = ({ icon: Icon, eyebrow, title }) => (
  <div className="guide-section-title">
    <span className="guide-section-icon">
      <Icon aria-hidden="true" />
    </span>
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  </div>
);

const GuideCard = ({ number, title, text }) => (
  <article className="guide-card">
    <span>{number}</span>
    <h3>{title}</h3>
    <p>{text}</p>
  </article>
);

const GuideConcept = ({ title, text }) => (
  <article className="guide-concept">
    <h3>{title}</h3>
    <p>{text}</p>
  </article>
);

export default ProjectGuidePage;
