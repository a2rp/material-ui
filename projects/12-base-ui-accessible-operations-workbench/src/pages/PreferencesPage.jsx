// PreferencesPage.jsx: Submits a validated request and updates practical team settings.
import { useState } from "react";
import { Button } from "@base-ui/react/button";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { Combobox } from "@base-ui/react/combobox";
import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Input } from "@base-ui/react/input";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Select } from "@base-ui/react/select";
import { Slider } from "@base-ui/react/slider";
import { Switch } from "@base-ui/react/switch";
import { FiCheck, FiPlus, FiSettings } from "react-icons/fi";

import PageHeading from "../components/ui/PageHeading.jsx";
import { requestTeams } from "../data/requests.js";

const workdayOptions = ["08:00", "08:30", "09:00", "09:30", "10:00"];

const PreferencesPage = ({
  requests,
  setRequests,
  preferences,
  setPreferences,
}) => {
  const [selectedTeam, setSelectedTeam] = useState(preferences.defaultTeam);
  const [requestPriority, setRequestPriority] = useState("Normal");
  const [requestCreated, setRequestCreated] = useState("");
  const [formKey, setFormKey] = useState(0);
  const selectedNotices = [
    ...(preferences.updates ? ["updates"] : []),
    ...(preferences.weeklySummary ? ["weekly-summary"] : []),
  ];

  const updatePreference = (name, value) => {
    setPreferences((current) => ({ ...current, [name]: value }));
  };

  const submitRequest = (values) => {
    const requestNumber = 2049 + requests.length - 6;
    const request = {
      id: `QP-${requestNumber}`,
      title: values.title,
      requester: "You",
      team: selectedTeam,
      priority: requestPriority,
      status: "Open",
      owner: "Unassigned",
      updated: "Just now",
      description: values.description,
    };

    setRequests((current) => [request, ...current]);
    setRequestCreated(`${request.id} was added to the request queue.`);
    setFormKey((current) => current + 1);
  };

  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="Request intake"
        title="Intake and preferences"
        description="Capture a clear request, then set the small preferences that make a team desk easier to use."
        icon={FiSettings}
      />

      <div className="settings-grid">
        <section className="panel intake-panel">
          <div className="panel-heading">
            <div>
              <h2>Submit a request</h2>
              <p>Required fields show a message when the form is submitted.</p>
            </div>
          </div>

          <Form
            key={formKey}
            className="request-form"
            onFormSubmit={submitRequest}
          >
            <Field.Root
              className="field-control"
              name="title"
              validate={(value) =>
                !value ? "Add a short request title." : null
              }
            >
              <Field.Label className="field-label">
                Request title <span aria-hidden="true">*</span>
              </Field.Label>
              <Input
                className="text-input"
                required
                maxLength={90}
                placeholder="Example: Replace room display cable"
              />
              <Field.Description className="field-help">
                Use one sentence that describes the work.
              </Field.Description>
              <Field.Error className="field-error" />
            </Field.Root>

            <Field.Root
              className="field-control"
              name="description"
              validate={(value) => (!value ? "Add a short description." : null)}
            >
              <Field.Label className="field-label">
                What needs to happen? <span aria-hidden="true">*</span>
              </Field.Label>
              <Input
                className="text-input"
                required
                placeholder="Share the detail the team needs to act."
              />
              <Field.Description className="field-help">
                This demo does not send the request outside this page.
              </Field.Description>
              <Field.Error className="field-error" />
            </Field.Root>

            <Field.Root className="field-control">
              <Field.Label className="field-label">Team</Field.Label>
              <Combobox.Root
                value={selectedTeam}
                onValueChange={setSelectedTeam}
              >
                <Combobox.InputGroup className="combobox-control">
                  <Combobox.Input
                    className="text-input"
                    aria-label="Choose a team"
                  />
                  <Combobox.Trigger
                    className="select-icon-button"
                    aria-label="Show teams"
                  >
                    ⌄
                  </Combobox.Trigger>
                </Combobox.InputGroup>
                <Combobox.Portal>
                  <Combobox.Positioner
                    className="popup-positioner"
                    sideOffset={5}
                  >
                    <Combobox.Popup className="popup-panel">
                      <Combobox.List>
                        {requestTeams.map((team) => (
                          <Combobox.Item
                            className="popup-item"
                            key={team}
                            value={team}
                          >
                            {team}
                            <Combobox.ItemIndicator aria-hidden="true">
                              ✓
                            </Combobox.ItemIndicator>
                          </Combobox.Item>
                        ))}
                        <Combobox.Empty className="empty-popup">
                          No team matches.
                        </Combobox.Empty>
                      </Combobox.List>
                    </Combobox.Popup>
                  </Combobox.Positioner>
                </Combobox.Portal>
              </Combobox.Root>
            </Field.Root>

            <fieldset className="choice-fieldset">
              <legend className="field-label">Priority</legend>
              <RadioGroup
                className="priority-options"
                value={requestPriority}
                onValueChange={setRequestPriority}
                aria-label="Request priority"
              >
                {["Low", "Normal", "Urgent"].map((priority) => (
                  <label className="radio-option" key={priority}>
                    <Radio.Root className="radio-control" value={priority}>
                      <Radio.Indicator className="radio-indicator" />
                    </Radio.Root>
                    {priority}
                  </label>
                ))}
              </RadioGroup>
            </fieldset>

            <div className="form-actions">
              <Button className="button button-primary" type="submit">
                <FiPlus aria-hidden="true" />
                Add to queue
              </Button>
              {requestCreated ? (
                <p className="success-message" role="status">
                  <FiCheck aria-hidden="true" />
                  {requestCreated}
                </p>
              ) : null}
            </div>
          </Form>
        </section>

        <section className="panel preference-panel">
          <div className="panel-heading">
            <div>
              <h2>Desk preferences</h2>
              <p>All settings update in memory and reset on refresh.</p>
            </div>
          </div>

          <fieldset className="preference-group">
            <legend className="field-label">Updates to include</legend>
            <CheckboxGroup
              className="checkbox-options"
              value={selectedNotices}
              onValueChange={(values) => {
                updatePreference("updates", values.includes("updates"));
                updatePreference(
                  "weeklySummary",
                  values.includes("weekly-summary"),
                );
              }}
              aria-label="Update preferences"
            >
              <label className="check-option">
                <Checkbox.Root className="checkbox-control" value="updates">
                  <Checkbox.Indicator className="checkbox-indicator">
                    ✓
                  </Checkbox.Indicator>
                </Checkbox.Root>
                Request assignment and status changes
              </label>
              <label className="check-option">
                <Checkbox.Root
                  className="checkbox-control"
                  value="weekly-summary"
                >
                  <Checkbox.Indicator className="checkbox-indicator">
                    ✓
                  </Checkbox.Indicator>
                </Checkbox.Root>
                Weekly queue summary
              </label>
            </CheckboxGroup>
          </fieldset>

          <div className="preference-row">
            <div>
              <strong>Compact request rows</strong>
              <small>Use less vertical space in the queue.</small>
            </div>
            <Switch.Root
              className="switch-control"
              checked={preferences.compactRows}
              onCheckedChange={(checked) =>
                updatePreference("compactRows", checked)
              }
              aria-label="Compact request rows"
            >
              <Switch.Thumb className="switch-thumb" />
            </Switch.Root>
          </div>

          <SelectField
            label="Default request team"
            value={preferences.defaultTeam}
            options={requestTeams}
            onChange={(value) => {
              updatePreference("defaultTeam", value);
              setSelectedTeam(value);
            }}
          />

          <SelectField
            label="Start of workday"
            value={preferences.workdayStart}
            options={workdayOptions}
            onChange={(value) => updatePreference("workdayStart", value)}
          />

          <div className="field-control">
            <Slider.Root
              className="slider-root"
              value={[preferences.density]}
              onValueChange={(values) => updatePreference("density", values[0])}
              min={20}
              max={80}
              step={10}
            >
              <div className="slider-label-row">
                <Slider.Label className="field-label">Row spacing</Slider.Label>
                <Slider.Value className="slider-value" />
              </div>
              <Slider.Control className="slider-control">
                <Slider.Track className="slider-track">
                  <Slider.Indicator className="slider-indicator" />
                </Slider.Track>
                <Slider.Thumb
                  className="slider-thumb"
                  aria-label="Row spacing"
                />
              </Slider.Control>
            </Slider.Root>
          </div>

          <RadioGroup
            className="direction-choice"
            value={preferences.direction}
            onValueChange={(direction) =>
              updatePreference("direction", direction)
            }
            aria-label="Text direction"
          >
            <span className="field-label">Text direction</span>
            {[
              { value: "ltr", label: "Left to right" },
              { value: "rtl", label: "Right to left" },
            ].map((choice) => (
              <label className="radio-option" key={choice.value}>
                <Radio.Root className="radio-control" value={choice.value}>
                  <Radio.Indicator className="radio-indicator" />
                </Radio.Root>
                {choice.label}
              </label>
            ))}
          </RadioGroup>
        </section>
      </div>
    </div>
  );
};

const SelectField = ({ label, value, options, onChange }) => (
  <Field.Root className="field-control">
    <Field.Label className="field-label">{label}</Field.Label>
    <Select.Root value={value} onValueChange={onChange} modal={false}>
      <Select.Trigger className="select-trigger" aria-label={label}>
        <Select.Value />
        <Select.Icon aria-hidden="true">⌄</Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="popup-positioner" sideOffset={5}>
          <Select.Popup className="popup-panel">
            <Select.List>
              {options.map((option) => (
                <Select.Item className="popup-item" key={option} value={option}>
                  <Select.ItemText>{option}</Select.ItemText>
                  <Select.ItemIndicator aria-hidden="true">
                    ✓
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  </Field.Root>
);

export default PreferencesPage;
