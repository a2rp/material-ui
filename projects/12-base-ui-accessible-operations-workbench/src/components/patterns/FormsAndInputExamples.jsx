// FormsAndInputExamples.jsx: Shows Base UI form, input, and selection patterns.
import { useState } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { Button } from "@base-ui/react/button";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { Combobox } from "@base-ui/react/combobox";
import { Field } from "@base-ui/react/field";
import { Fieldset } from "@base-ui/react/fieldset";
import { Form } from "@base-ui/react/form";
import { Input } from "@base-ui/react/input";
import { NumberField } from "@base-ui/react/number-field";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Select } from "@base-ui/react/select";
import { Slider } from "@base-ui/react/slider";
import { Switch } from "@base-ui/react/switch";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import {
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiMinus,
  FiPlus,
} from "react-icons/fi";

const teamOptions = ["Workplace", "Equipment", "Operations", "Supplies"];
const priorityOptions = ["Low", "Normal", "Urgent"];

const FormsAndInputExamples = ({ itemId }) => {
  switch (itemId) {
    case "button":
      return <ButtonExample />;
    case "checkbox":
      return <CheckboxExample />;
    case "checkbox-group":
      return <CheckboxGroupExample />;
    case "autocomplete":
      return <AutocompleteExample />;
    case "combobox":
      return <ComboboxExample />;
    case "field":
      return <FieldExample />;
    case "fieldset":
      return <FieldsetExample />;
    case "form":
      return <FormExample />;
    case "input":
      return <InputExample />;
    case "number-field":
      return <NumberFieldExample />;
    case "radio-group":
      return <RadioGroupExample />;
    case "select":
      return <SelectExample />;
    case "slider":
      return <SliderExample />;
    case "switch":
      return <SwitchExample />;
    case "toggle":
      return <ToggleExample />;
    case "toggle-group":
      return <ToggleGroupExample />;
    case "listbox":
      return <PreviewNotice label="Listbox" />;
    case "otp-field":
      return <PreviewNotice label="OTP Field" />;
    case "password-field":
      return <PreviewNotice label="Password Field" />;
    default:
      return <p className="demo-help">Choose a form or input example.</p>;
  }
};

const ButtonExample = () => {
  const [saved, setSaved] = useState(false);
  return (
    <div className="demo-stack">
      <p className="demo-help">
        Button keeps native button behavior and supports disabled and
        render-prop states.
      </p>
      <div className="demo-inline">
        <Button
          className="button button-primary"
          onClick={() => setSaved(true)}
        >
          {saved ? (
            <FiCheck aria-hidden="true" />
          ) : (
            <FiPlus aria-hidden="true" />
          )}
          {saved ? "Added to queue" : "Add request"}
        </Button>
        <Button className="button button-secondary" disabled>
          Unavailable action
        </Button>
      </div>
      <span className="demo-live" role="status">
        {saved
          ? "The example action ran."
          : "The second control demonstrates disabled state."}
      </span>
    </div>
  );
};

const CheckboxExample = () => {
  const [checked, setChecked] = useState(true);
  return (
    <label className="check-option demo-check-option">
      <Checkbox.Root
        className="checkbox-control"
        checked={checked}
        onCheckedChange={setChecked}
      >
        <Checkbox.Indicator className="checkbox-indicator">
          <FiCheck aria-hidden="true" />
        </Checkbox.Indicator>
      </Checkbox.Root>
      Include a status note
    </label>
  );
};

const CheckboxGroupExample = () => {
  const [value, setValue] = useState(["owner"]);
  return (
    <CheckboxGroup
      className="demo-choice-list"
      value={value}
      onValueChange={setValue}
      aria-label="Updates to receive"
    >
      {[
        { value: "owner", label: "Owner changes" },
        { value: "status", label: "Status changes" },
        { value: "summary", label: "Weekly summary" },
      ].map((option) => (
        <label className="check-option" key={option.value}>
          <Checkbox.Root className="checkbox-control" value={option.value}>
            <Checkbox.Indicator className="checkbox-indicator">
              <FiCheck aria-hidden="true" />
            </Checkbox.Indicator>
          </Checkbox.Root>
          {option.label}
        </label>
      ))}
      <span className="demo-live" role="status">
        {value.length} choices selected
      </span>
    </CheckboxGroup>
  );
};

const AutocompleteExample = () => (
  <div className="demo-stack">
    <label className="field-label" htmlFor="autocomplete-demo">
      Team suggestion
    </label>
    <Autocomplete.Root items={teamOptions} autoHighlight>
      <Autocomplete.InputGroup className="combobox-control">
        <Autocomplete.Input
          id="autocomplete-demo"
          className="text-input"
          placeholder="Type a team name"
        />
        <Autocomplete.Trigger
          className="select-icon-button"
          aria-label="Show team suggestions"
        >
          <FiChevronDown aria-hidden="true" />
        </Autocomplete.Trigger>
      </Autocomplete.InputGroup>
      <Autocomplete.Portal>
        <Autocomplete.Positioner className="popup-positioner" sideOffset={5}>
          <Autocomplete.Popup className="popup-panel">
            <Autocomplete.List>
              {teamOptions.map((team) => (
                <Autocomplete.Item
                  className="popup-item"
                  key={team}
                  value={team}
                >
                  {team}
                </Autocomplete.Item>
              ))}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
    <p className="demo-help">
      Suggestions filter as the input changes. Arrow keys move through the list
      and Enter chooses a row.
    </p>
  </div>
);

const ComboboxExample = () => (
  <div className="demo-stack">
    <Combobox.Root
      items={["Rohan Das", "Nina Patel", "Maya Chen", "Kabir Shah"]}
    >
      <Combobox.Label className="field-label">
        Assign to a teammate
      </Combobox.Label>
      <Combobox.InputGroup className="combobox-control">
        <Combobox.Input className="text-input" placeholder="Search teammates" />
        <Combobox.Trigger
          className="select-icon-button"
          aria-label="Show teammates"
        >
          <FiChevronDown aria-hidden="true" />
        </Combobox.Trigger>
      </Combobox.InputGroup>
      <Combobox.Portal>
        <Combobox.Positioner className="popup-positioner" sideOffset={5}>
          <Combobox.Popup className="popup-panel">
            <Combobox.List>
              {["Rohan Das", "Nina Patel", "Maya Chen", "Kabir Shah"].map(
                (person) => (
                  <Combobox.Item
                    className="popup-item"
                    key={person}
                    value={person}
                  >
                    {person}
                    <Combobox.ItemIndicator aria-hidden="true">
                      <FiCheck />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                ),
              )}
              <Combobox.Empty className="empty-popup">
                No teammate matches.
              </Combobox.Empty>
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
    <p className="demo-help">
      The text input and matching list share one selection model.
    </p>
  </div>
);

const FieldExample = () => (
  <Field.Root
    className="field-control"
    name="field-example"
    validate={(value) => (!value ? "Add a short title." : null)}
  >
    <Field.Label className="field-label">Request title</Field.Label>
    <Input
      className="text-input"
      placeholder="Example: Check room display"
      required
    />
    <Field.Description className="field-help">
      Field connects an input to its label and help text.
    </Field.Description>
    <Field.Error className="field-error" />
  </Field.Root>
);

const FieldsetExample = () => (
  <Fieldset.Root className="fieldset-demo">
    <Fieldset.Legend className="field-label">
      Where should the team start?
    </Fieldset.Legend>
    {["Check the room", "Contact the requester"].map((label) => (
      <label className="check-option" key={label}>
        <Checkbox.Root className="checkbox-control">
          <Checkbox.Indicator className="checkbox-indicator">
            <FiCheck aria-hidden="true" />
          </Checkbox.Indicator>
        </Checkbox.Root>
        {label}
      </label>
    ))}
  </Fieldset.Root>
);

const FormExample = () => {
  const [message, setMessage] = useState(
    "Submit the form to see its validated value.",
  );
  return (
    <Form
      className="demo-stack"
      onFormSubmit={(values) => setMessage(`Submitted: ${values.subject}`)}
    >
      <Field.Root
        className="field-control"
        name="subject"
        validate={(value) => (!value ? "A subject is required." : null)}
      >
        <Field.Label className="field-label">Subject</Field.Label>
        <Input
          className="text-input"
          required
          placeholder="A short request subject"
        />
        <Field.Error className="field-error" />
      </Field.Root>
      <Button className="button button-primary" type="submit">
        Submit example <FiArrowRight aria-hidden="true" />
      </Button>
      <span className="demo-live" role="status">
        {message}
      </span>
    </Form>
  );
};

const InputExample = () => {
  const [query, setQuery] = useState("");
  return (
    <Field.Root className="field-control">
      <Field.Label className="field-label">Find a request</Field.Label>
      <Input
        className="text-input"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search request titles"
      />
      <Field.Description className="field-help">
        {query
          ? `Filtering the example for "${query}".`
          : "Search inputs use type=search and a visible label."}
      </Field.Description>
    </Field.Root>
  );
};

const NumberFieldExample = () => (
  <div className="demo-stack">
    <NumberField.Root
      className="number-field"
      defaultValue={2}
      min={1}
      max={12}
    >
      <NumberField.Group className="number-field-group">
        <NumberField.Decrement
          className="icon-button"
          aria-label="Remove one seat"
        >
          <FiMinus aria-hidden="true" />
        </NumberField.Decrement>
        <NumberField.Input
          className="number-input"
          aria-label="Seats to prepare"
        />
        <NumberField.Increment
          className="icon-button"
          aria-label="Add one seat"
        >
          <FiPlus aria-hidden="true" />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
    <p className="demo-help">
      Seats to prepare. Direct entry, min and max bounds, and arrow keys are
      supported.
    </p>
  </div>
);

const RadioGroupExample = () => {
  const [value, setValue] = useState("Normal");
  return (
    <RadioGroup
      className="demo-choice-list"
      value={value}
      onValueChange={setValue}
      aria-label="Request urgency"
    >
      {priorityOptions.map((priority) => (
        <label className="radio-option" key={priority}>
          <Radio.Root className="radio-control" value={priority}>
            <Radio.Indicator className="radio-indicator" />
          </Radio.Root>
          {priority}
        </label>
      ))}
      <span className="demo-live" role="status">
        Selected: {value}
      </span>
    </RadioGroup>
  );
};

const SelectExample = () => {
  const [value, setValue] = useState("Workplace");
  return (
    <div className="demo-stack">
      <label className="field-label">Request team</label>
      <Select.Root value={value} onValueChange={setValue} modal={false}>
        <Select.Trigger className="select-trigger" aria-label="Request team">
          <Select.Value />
          <Select.Icon aria-hidden="true">
            <FiChevronDown />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner className="popup-positioner" sideOffset={5}>
            <Select.Popup className="popup-panel">
              <Select.List>
                {teamOptions.map((team) => (
                  <Select.Item className="popup-item" key={team} value={team}>
                    <Select.ItemText>{team}</Select.ItemText>
                    <Select.ItemIndicator aria-hidden="true">
                      <FiCheck />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <span className="demo-live" role="status">
        Selected team: {value}
      </span>
    </div>
  );
};

const SliderExample = () => {
  const [value, setValue] = useState([40]);
  return (
    <Slider.Root
      className="slider-root"
      value={value}
      onValueChange={setValue}
      min={0}
      max={100}
      step={10}
    >
      <div className="slider-label-row">
        <Slider.Label className="field-label">Queue density</Slider.Label>
        <Slider.Value className="slider-value" />
      </div>
      <Slider.Control className="slider-control">
        <Slider.Track className="slider-track">
          <Slider.Indicator className="slider-indicator" />
        </Slider.Track>
        <Slider.Thumb className="slider-thumb" aria-label="Queue density" />
      </Slider.Control>
    </Slider.Root>
  );
};

const SwitchExample = () => {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="preference-row demo-switch-row">
      <div>
        <strong>Show due date reminders</strong>
        <small>Current state: {enabled ? "On" : "Off"}</small>
      </div>
      <Switch.Root
        className="switch-control"
        checked={enabled}
        onCheckedChange={setEnabled}
        aria-label="Show due date reminders"
      >
        <Switch.Thumb className="switch-thumb" />
      </Switch.Root>
    </div>
  );
};

const ToggleExample = () => {
  const [pressed, setPressed] = useState(false);
  return (
    <div className="demo-inline">
      <Toggle
        className="button toggle-button"
        pressed={pressed}
        onPressedChange={setPressed}
        aria-label="Pin this request"
      >
        <FiCheck aria-hidden="true" /> Pin request
      </Toggle>
      <span className="demo-live" role="status">
        {pressed ? "Pinned" : "Not pinned"}
      </span>
    </div>
  );
};

const ToggleGroupExample = () => {
  const [value, setValue] = useState(["mine"]);
  return (
    <ToggleGroup
      className="toggle-group"
      value={value}
      onValueChange={setValue}
      aria-label="Filter owners"
    >
      <Toggle className="button toggle-button" value="mine">
        Mine
      </Toggle>
      <Toggle className="button toggle-button" value="team">
        Team
      </Toggle>
      <Toggle className="button toggle-button" value="unassigned">
        Unassigned
      </Toggle>
    </ToggleGroup>
  );
};

const PreviewNotice = ({ label }) => {
  const slug = label.toLowerCase().replaceAll(" ", "-");
  return (
    <div className="preview-notice">
      <strong>{label} is marked Preview</strong>
      <p>
        This API is listed for study only. The request workflow does not depend
        on preview status.
      </p>
      <a
        className="button button-secondary"
        href={`https://base-ui.com/react/components/${slug}`}
        target="_blank"
        rel="noreferrer"
      >
        Read the official docs <FiArrowRight aria-hidden="true" />
      </a>
    </div>
  );
};

export default FormsAndInputExamples;
