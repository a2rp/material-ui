// componentCatalog.js: Maps the official Base UI catalog to roles and useful APIs.
const docs = (id) => `https://base-ui.com/react/components/${id}`;

const entry = (id, label, family, summary, api, parts, preview = false) => ({
    id,
    label,
    family,
    summary,
    api,
    parts,
    preview,
    docs: docs(id),
});

export const componentFamilies = [
    { id: "forms", label: "Forms and input", description: "Collect, choose, and adjust a value." },
    { id: "navigation", label: "Navigation", description: "Move through related tools and actions." },
    { id: "overlays", label: "Overlays", description: "Show focused actions and supporting context." },
    { id: "disclosure", label: "Disclosure and layout", description: "Reveal information and organize content." },
    { id: "feedback", label: "Feedback and data", description: "Show status, progress, and short updates." },
];

export const componentCatalog = [
    entry("accordion", "Accordion", "disclosure", "Expands one or more sections while keeping the rest of the page compact.", "Accordion.Root type, Item value, Trigger, and Panel", "Root, Item, Header, Trigger, Panel"),
    entry("alert-dialog", "Alert Dialog", "overlays", "Requests a deliberate response before an important action continues.", "AlertDialog.Root modal, Trigger, Title, Description, and Close", "Root, Trigger, Portal, Backdrop, Popup, Title, Description, Close"),
    entry("autocomplete", "Autocomplete", "forms", "Filters suggestions as a person types and lets them choose a known value.", "Autocomplete.Root items, Input, List, and Item", "Root, InputGroup, Input, Trigger, Portal, Positioner, Popup, List, Item"),
    entry("avatar", "Avatar", "feedback", "Shows a person image when available and a readable fallback otherwise.", "Avatar.Root, Image, and Fallback", "Root, Image, Fallback"),
    entry("button", "Button", "forms", "Runs one clear action and supports native disabled behavior.", "Button render, disabled, and native button props", "Button"),
    entry("checkbox", "Checkbox", "forms", "Stores one on or off choice with a visible checked state.", "Checkbox.Root checked and onCheckedChange", "Root, Indicator"),
    entry("checkbox-group", "Checkbox Group", "forms", "Keeps related multi-select choices together under one accessible label.", "CheckboxGroup value and onValueChange", "CheckboxGroup with Checkbox.Root"),
    entry("collapsible", "Collapsible", "disclosure", "Shows or hides a short optional detail section.", "Collapsible.Root open, Trigger, and Panel", "Root, Trigger, Panel"),
    entry("combobox", "Combobox", "forms", "Combines text entry with a selectable list of matching records.", "Combobox.Root value, Input, List, and Item", "Root, Label, InputGroup, Input, Trigger, Portal, Positioner, Popup, List, Item"),
    entry("context-menu", "Context Menu", "navigation", "Offers relevant actions from a pointer or keyboard context menu.", "ContextMenu.Root, Trigger, and Menu.Item", "Root, Trigger, Portal, Positioner, Popup, Item"),
    entry("dialog", "Dialog", "overlays", "Keeps a short review task in context and manages focus while open.", "Dialog.Root modal, Trigger, Popup, and Close", "Root, Trigger, Portal, Backdrop, Popup, Title, Description, Close"),
    entry("drawer", "Drawer", "overlays", "Presents a side panel for a task while retaining the current page.", "Drawer.Root modal, Trigger, Popup, and Close", "Root, Trigger, Portal, Backdrop, Viewport, Popup, Title, Description, Close"),
    entry("field", "Field", "forms", "Connects an input to its label, help text, and validation message.", "Field.Root name, Label, Description, Error, and Input", "Root, Label, Description, Error, Control"),
    entry("fieldset", "Fieldset", "forms", "Groups related fields with a legend that explains their shared purpose.", "Fieldset.Root and Fieldset.Legend", "Root, Legend"),
    entry("form", "Form", "forms", "Coordinates validation and submit behavior for a group of fields.", "Form onSubmit and Field error state", "Form with Field parts"),
    entry("input", "Input", "forms", "Provides a native text entry control with Base UI state and styling hooks.", "Input type, value, and onChange", "Input"),
    entry("menu", "Menu", "navigation", "Groups a short set of keyboard-navigable actions.", "Menu.Root modal, Trigger, and Item", "Root, Trigger, Portal, Positioner, Popup, Item, CheckboxItem"),
    entry("menubar", "Menubar", "navigation", "Keeps several related menus in one horizontal keyboard navigation region.", "Menubar.Root and nested Menu.Root groups", "Root and Menu parts"),
    entry("meter", "Meter", "feedback", "Reports a measured value against a known range without implying a task is running.", "Meter.Root value, min, max, Track, and Indicator", "Root, Label, Track, Indicator"),
    entry("navigation-menu", "Navigation Menu", "navigation", "Organizes destinations and optional supporting panels.", "NavigationMenu.Root, Trigger, and Content", "Root, List, Item, Trigger, Content, Portal, Positioner"),
    entry("number-field", "Number Field", "forms", "Adjusts a numeric value with direct text entry and increment controls.", "NumberField.Root value, min, max, Increment, and Decrement", "Root, Group, Decrement, Input, Increment"),
    entry("popover", "Popover", "overlays", "Anchors a small interactive panel to the control that opened it.", "Popover.Root, Trigger, and Popup", "Root, Trigger, Portal, Positioner, Popup, Close"),
    entry("preview-card", "Preview Card", "overlays", "Shows a compact preview next to a link before a person opens it.", "PreviewCard.Root, Trigger, and Popup", "Root, Trigger, Portal, Positioner, Popup"),
    entry("progress", "Progress", "feedback", "Shows progress toward a known amount of work.", "Progress.Root value, Label, Track, and Indicator", "Root, Label, Track, Indicator"),
    entry("radio-group", "Radio Group", "forms", "Lets a person choose one option from a small related set.", "RadioGroup.Root value and Radio.Root", "RadioGroup.Root, Radio.Root, Radio.Indicator"),
    entry("scroll-area", "Scroll Area", "disclosure", "Keeps a long content list scrollable inside a bounded region.", "ScrollArea.Root, Viewport, Scrollbar, and Thumb", "Root, Viewport, Content, Scrollbar, Thumb"),
    entry("select", "Select", "forms", "Chooses one known value from a labeled list of options.", "Select.Root value, Trigger, Item, and onValueChange", "Root, Label, Trigger, Value, Portal, Positioner, Popup, List, Item"),
    entry("separator", "Separator", "disclosure", "Marks a meaningful visual boundary between related sections.", "Separator orientation and decorative", "Separator"),
    entry("slider", "Slider", "forms", "Adjusts a number across a defined range with pointer and keyboard input.", "Slider.Root value, min, max, and step", "Root, Label, Value, Control, Track, Thumb"),
    entry("switch", "Switch", "forms", "Turns a single setting on or off and announces its current state.", "Switch.Root checked and onCheckedChange", "Root, Thumb"),
    entry("tabs", "Tabs", "navigation", "Moves among related panels without leaving the current route.", "Tabs.Root value, List, Tab, and Panel", "Root, List, Tab, Indicator, Panel"),
    entry("toast", "Toast", "feedback", "Announces a brief result without interrupting the current task.", "Toast.Provider, Root, Title, Description, and useToastManager", "Provider, Viewport, Root, Content, Title, Description, Close"),
    entry("toggle", "Toggle", "forms", "Keeps a single pressed or unpressed tool choice visible.", "Toggle pressed and onPressedChange", "Toggle"),
    entry("toggle-group", "Toggle Group", "forms", "Coordinates a one-choice or multi-choice set of pressed controls.", "ToggleGroup value, onValueChange, and Toggle", "ToggleGroup with Toggle"),
    entry("toolbar", "Toolbar", "navigation", "Groups related actions with keyboard navigation for a compact tool strip.", "Toolbar.Root orientation and Toolbar.Button", "Root, Group, Button, Input, Separator"),
    entry("tooltip", "Tooltip", "overlays", "Adds a short explanation without replacing its control's accessible name.", "Tooltip.Provider, Root, Trigger, and Popup", "Provider, Root, Trigger, Portal, Positioner, Popup"),
    entry("listbox", "Listbox", "forms", "Provides a selectable list for custom collection interfaces.", "Listbox.Root, Item, and selected value", "Root, Item, ItemIndicator", true),
    entry("otp-field", "OTP Field", "forms", "Collects a short one-time code across separate input slots.", "OTPField.Root, Input, and Slot", "Root, Input, Group, Slot, Separator", true),
    entry("password-field", "Password Field", "forms", "Combines password entry with a reveal control.", "PasswordField.Root, Input, and VisibilityToggle", "Root, Input, VisibilityToggle, VisibilityIcon", true),
];

export const stableComponentCount = componentCatalog.filter((item) => !item.preview).length;
export const previewComponentCount = componentCatalog.filter((item) => item.preview).length;

export const componentFamiliesWithCounts = componentFamilies.map((family) => ({
    ...family,
    count: componentCatalog.filter((item) => item.family === family.id && !item.preview).length,
}));
