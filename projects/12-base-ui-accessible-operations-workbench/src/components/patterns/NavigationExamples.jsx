// NavigationExamples.jsx: Demonstrates keyboard friendly navigation and action groups.
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ContextMenu } from "@base-ui/react/context-menu";
import { Menu } from "@base-ui/react/menu";
import { Menubar } from "@base-ui/react/menubar";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { Tabs } from "@base-ui/react/tabs";
import { Toolbar } from "@base-ui/react/toolbar";
import {
  FiArrowRight,
  FiCopy,
  FiEdit2,
  FiMoreHorizontal,
  FiPlus,
} from "react-icons/fi";

const NavigationExamples = ({ itemId }) => {
  switch (itemId) {
    case "context-menu":
      return <ContextMenuExample />;
    case "menu":
      return <MenuExample />;
    case "menubar":
      return <MenubarExample />;
    case "navigation-menu":
      return <NavigationMenuExample />;
    case "tabs":
      return <TabsExample />;
    case "toolbar":
      return <ToolbarExample />;
    default:
      return <p className="demo-help">Choose a navigation example.</p>;
  }
};

const ContextMenuExample = () => {
  const [message, setMessage] = useState(
    "Right click or use the keyboard context-menu key on the request card.",
  );
  return (
    <div className="demo-stack">
      <ContextMenu.Root>
        <ContextMenu.Trigger className="context-card">
          <span className="request-priority-dot" data-priority="Normal" />
          <span>
            <strong>Replace the meeting room cable</strong>
            <small>QP-2048 / Workplace</small>
          </span>
          <FiMoreHorizontal aria-hidden="true" />
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner className="popup-positioner" sideOffset={5}>
            <ContextMenu.Popup className="popup-panel action-menu">
              <ContextMenu.Item
                className="popup-item"
                onClick={() =>
                  setMessage("The request title is ready to edit.")
                }
              >
                <FiEdit2 aria-hidden="true" /> Edit request
              </ContextMenu.Item>
              <ContextMenu.Item
                className="popup-item"
                onClick={() => setMessage("A copy of QP-2048 was prepared.")}
              >
                <FiCopy aria-hidden="true" /> Copy request ID
              </ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
      <span className="demo-live" role="status">
        {message}
      </span>
    </div>
  );
};

const MenuExample = () => {
  const [message, setMessage] = useState("Choose an action from the menu.");
  return (
    <div className="demo-stack">
      <Menu.Root modal={false}>
        <Menu.Trigger className="button button-secondary">
          Request actions <FiMoreHorizontal aria-hidden="true" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="popup-positioner" sideOffset={5}>
            <Menu.Popup className="popup-panel action-menu">
              <Menu.Item
                className="popup-item"
                onClick={() => setMessage("A new request draft is ready.")}
              >
                <FiPlus aria-hidden="true" /> New request
              </Menu.Item>
              <Menu.Item
                className="popup-item"
                onClick={() =>
                  setMessage("The current request was marked for review.")
                }
              >
                Send to review
              </Menu.Item>
              <Menu.Item className="popup-item" disabled>
                Archive request
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <span className="demo-live" role="status">
        {message}
      </span>
      <p className="demo-help">
        This menu uses modal={false}, so opening it does not lock page scrolling
        or move the layout.
      </p>
    </div>
  );
};

const MenubarExample = () => {
  const [message, setMessage] = useState(
    "The menubar shares arrow-key movement across its menus.",
  );
  return (
    <div className="demo-stack">
      <Menubar className="menubar" modal={false} aria-label="Request tools">
        {[
          { label: "File", actions: ["New request", "Duplicate request"] },
          { label: "Review", actions: ["Assign owner", "Mark complete"] },
        ].map((group) => (
          <Menu.Root key={group.label}>
            <Menu.Trigger className="menubar-trigger">
              {group.label}
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner className="popup-positioner" sideOffset={5}>
                <Menu.Popup className="popup-panel action-menu">
                  {group.actions.map((action) => (
                    <Menu.Item
                      className="popup-item"
                      key={action}
                      onClick={() => setMessage(`${action} selected.`)}
                    >
                      {action}
                    </Menu.Item>
                  ))}
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        ))}
      </Menubar>
      <span className="demo-live" role="status">
        {message}
      </span>
    </div>
  );
};

const NavigationMenuExample = () => (
  <div className="demo-stack">
    <NavigationMenu.Root className="navigation-menu">
      <NavigationMenu.List className="navigation-menu-list">
        <NavigationMenu.Item className="navigation-menu-item">
          <NavigationMenu.Link
            className="navigation-menu-link"
            render={<NavLink to="/requests" />}
          >
            Request queue
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item className="navigation-menu-item">
          <NavigationMenu.Trigger className="navigation-menu-trigger">
            Workflows <NavigationMenu.Icon aria-hidden="true" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner
              className="popup-positioner"
              sideOffset={6}
            >
              <NavigationMenu.Popup className="popup-panel navigation-menu-popup">
                <NavigationMenu.Content className="navigation-menu-content">
                  <NavLink to="/preferences">
                    <strong>Request intake</strong>
                    <small>Capture a clear new request.</small>
                  </NavLink>
                  <NavLink to="/patterns">
                    <strong>Component examples</strong>
                    <small>See the interaction patterns.</small>
                  </NavLink>
                </NavigationMenu.Content>
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
    <p className="demo-help">
      The trigger opens an optional destination panel. The direct link stays a
      regular navigation link.
    </p>
  </div>
);

const TabsExample = () => (
  <Tabs.Root className="demo-tabs" defaultValue="summary">
    <Tabs.List className="tabs-list" aria-label="Request details">
      <Tabs.Tab className="tabs-tab" value="summary">
        Summary
      </Tabs.Tab>
      <Tabs.Tab className="tabs-tab" value="activity">
        Activity
      </Tabs.Tab>
      <Tabs.Indicator className="tabs-indicator" />
    </Tabs.List>
    <Tabs.Panel className="tabs-panel" value="summary">
      The room display cable needs a replacement before the next team session.
    </Tabs.Panel>
    <Tabs.Panel className="tabs-panel" value="activity">
      Submitted by Nina Patel. Owner is Rohan Das. Last updated today.
    </Tabs.Panel>
  </Tabs.Root>
);

const ToolbarExample = () => {
  const [message, setMessage] = useState("Select a toolbar action.");
  return (
    <div className="demo-stack">
      <Toolbar.Root className="toolbar" aria-label="Request editor tools">
        <Toolbar.Group className="toolbar-group">
          <Toolbar.Button
            className="icon-button"
            aria-label="Add request"
            data-title="Add request"
            onClick={() => setMessage("Add request selected.")}
          >
            <FiPlus aria-hidden="true" />
          </Toolbar.Button>
          <Toolbar.Button
            className="icon-button"
            aria-label="Edit request"
            data-title="Edit request"
            onClick={() => setMessage("Edit request selected.")}
          >
            <FiEdit2 aria-hidden="true" />
          </Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Separator className="toolbar-separator" />
        <Toolbar.Button
          className="button button-text"
          onClick={() => setMessage("The queue is open.")}
        >
          Open queue <FiArrowRight aria-hidden="true" />
        </Toolbar.Button>
      </Toolbar.Root>
      <span className="demo-live" role="status">
        {message}
      </span>
    </div>
  );
};

export default NavigationExamples;
