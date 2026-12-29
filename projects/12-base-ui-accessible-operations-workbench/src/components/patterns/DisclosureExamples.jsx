// DisclosureExamples.jsx: Demonstrates expandable content and bounded scrolling.
import { useState } from "react";
import { Accordion } from "@base-ui/react/accordion";
import { Collapsible } from "@base-ui/react/collapsible";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Separator } from "@base-ui/react/separator";
import { FiChevronDown, FiMinus, FiPlus } from "react-icons/fi";

const DisclosureExamples = ({ itemId }) => {
  switch (itemId) {
    case "accordion":
      return <AccordionExample />;
    case "collapsible":
      return <CollapsibleExample />;
    case "scroll-area":
      return <ScrollAreaExample />;
    case "separator":
      return <SeparatorExample />;
    default:
      return <p className="demo-help">Choose a disclosure example.</p>;
  }
};

const AccordionExample = () => (
  <Accordion.Root className="accordion" defaultValue={["intake"]} multiple>
    <Accordion.Item className="accordion-item" value="intake">
      <Accordion.Header className="accordion-header">
        <Accordion.Trigger className="accordion-trigger">
          Capture a useful request <FiChevronDown aria-hidden="true" />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel className="accordion-panel">
        <p>
          Give the work a short title, choose the team, and include the detail
          needed for the first action.
        </p>
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item className="accordion-item" value="assignment">
      <Accordion.Header className="accordion-header">
        <Accordion.Trigger className="accordion-trigger">
          Make ownership clear <FiChevronDown aria-hidden="true" />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel className="accordion-panel">
        <p>
          Assign one teammate and keep the current status visible to the team.
        </p>
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion.Root>
);

const CollapsibleExample = () => {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible.Root
      className="collapsible"
      open={open}
      onOpenChange={setOpen}
    >
      <div className="collapsible-heading">
        <div>
          <strong>Internal handling note</strong>
          <small>Optional information for the assigned teammate</small>
        </div>
        <Collapsible.Trigger className="button button-secondary">
          {open ? "Hide note" : "Show note"}{" "}
          {open ? (
            <FiMinus aria-hidden="true" />
          ) : (
            <FiPlus aria-hidden="true" />
          )}
        </Collapsible.Trigger>
      </div>
      <Collapsible.Panel className="collapsible-panel">
        Ask facilities to check the spare cable cabinet before ordering a
        replacement.
      </Collapsible.Panel>
    </Collapsible.Root>
  );
};

const ScrollAreaExample = () => (
  <ScrollArea.Root className="scroll-area">
    <ScrollArea.Viewport
      className="scroll-area-viewport"
      aria-label="Recent request activity"
    >
      <ScrollArea.Content className="scroll-area-content">
        {[
          "Request submitted by Nina Patel",
          "Assigned to Rohan Das",
          "Status changed to In progress",
          "Facilities note added",
          "Replacement cable located",
          "Request marked complete",
          "Team member left a follow-up note",
          "Request history reviewed",
        ].map((activity, index) => (
          <div className="scroll-area-row" key={activity}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {activity}
          </div>
        ))}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar
      className="scroll-area-scrollbar"
      orientation="vertical"
    >
      <ScrollArea.Thumb className="scroll-area-thumb" />
    </ScrollArea.Scrollbar>
  </ScrollArea.Root>
);

const SeparatorExample = () => (
  <div className="separator-example">
    <div>
      <strong>Request owner</strong>
      <span>Rohan Das</span>
    </div>
    <Separator className="content-separator" />
    <div>
      <strong>Next review</strong>
      <span>Today at 3:00 PM</span>
    </div>
    <p className="demo-help">
      This separator is decorative because the labels already describe each
      value.
    </p>
  </div>
);

export default DisclosureExamples;
