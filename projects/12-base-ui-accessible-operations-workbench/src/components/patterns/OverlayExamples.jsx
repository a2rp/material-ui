// OverlayExamples.jsx: Shows confirmation, task panels, anchored content, and tooltips.
import { useState } from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Dialog } from "@base-ui/react/dialog";
import { Drawer } from "@base-ui/react/drawer";
import { Popover } from "@base-ui/react/popover";
import { PreviewCard } from "@base-ui/react/preview-card";
import { Tooltip } from "@base-ui/react/tooltip";
import { FiArrowRight, FiInfo, FiX } from "react-icons/fi";

const OverlayExamples = ({ itemId }) => {
  switch (itemId) {
    case "alert-dialog":
      return <AlertDialogExample />;
    case "dialog":
      return <DialogExample />;
    case "drawer":
      return <DrawerExample />;
    case "popover":
      return <PopoverExample />;
    case "preview-card":
      return <PreviewCardExample />;
    case "tooltip":
      return <TooltipExample />;
    default:
      return <p className="demo-help">Choose an overlay example.</p>;
  }
};

const AlertDialogExample = () => {
  const [message, setMessage] = useState("The action needs a clear decision.");
  return (
    <div className="demo-stack">
      <AlertDialog.Root
        onOpenChange={(open) => {
          if (!open) setMessage("The request is still in the queue.");
        }}
      >
        <AlertDialog.Trigger className="button button-danger">
          Close this request
        </AlertDialog.Trigger>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop className="dialog-backdrop" />
          <AlertDialog.Popup className="dialog-popup alert-dialog-popup">
            <span className="dialog-icon">
              <FiInfo aria-hidden="true" />
            </span>
            <AlertDialog.Title className="dialog-title">
              Close this request?
            </AlertDialog.Title>
            <AlertDialog.Description className="dialog-description">
              This is a demo confirmation. The request will be marked complete
              only if you choose the action below.
            </AlertDialog.Description>
            <div className="dialog-actions">
              <AlertDialog.Close className="button button-secondary">
                Keep open
              </AlertDialog.Close>
              <AlertDialog.Close
                className="button button-danger"
                onClick={() =>
                  setMessage("The request was marked complete in this example.")
                }
              >
                Close request
              </AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
      <span className="demo-live" role="status">
        {message}
      </span>
      <p className="demo-help">
        Alert dialogs reserve a clear decision for a consequential action and
        return focus to the trigger when closed.
      </p>
    </div>
  );
};

const DialogExample = () => (
  <div className="demo-stack">
    <Dialog.Root modal="trap-focus">
      <Dialog.Trigger className="button button-secondary">
        Review request details
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Popup className="dialog-popup">
          <div className="dialog-heading">
            <div>
              <span className="eyebrow">QP-2048 / Workplace</span>
              <Dialog.Title className="dialog-title">
                Meeting room display cable
              </Dialog.Title>
            </div>
            <Dialog.Close
              className="icon-button"
              aria-label="Close details"
              data-title="Close"
            >
              <FiX aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="dialog-description">
            The team needs a replacement cable before the next planning session.
          </Dialog.Description>
          <div className="dialog-callout">
            <strong>Current owner</strong>
            <span>Rohan Das</span>
          </div>
          <Dialog.Close className="button button-primary">Done</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
    <p className="demo-help">
      The dialog traps keyboard focus while open and leaves the document scroll
      model in place.
    </p>
  </div>
);

const DrawerExample = () => (
  <div className="demo-stack">
    <Drawer.Root modal="trap-focus" swipeDirection="right">
      <Drawer.Trigger className="button button-secondary">
        Open assignment panel <FiArrowRight aria-hidden="true" />
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className="dialog-backdrop" />
        <Drawer.Viewport className="drawer-viewport">
          <Drawer.Popup className="drawer-popup">
            <div className="dialog-heading">
              <div>
                <span className="eyebrow">QP-2048</span>
                <Drawer.Title className="dialog-title">
                  Assign request
                </Drawer.Title>
              </div>
              <Drawer.Close
                className="icon-button"
                aria-label="Close assignment panel"
                data-title="Close"
              >
                <FiX aria-hidden="true" />
              </Drawer.Close>
            </div>
            <Drawer.Description className="dialog-description">
              Choose a teammate to make ownership clear.
            </Drawer.Description>
            <div className="owner-choice-list">
              <button type="button">
                Rohan Das <span>Workplace</span>
              </button>
              <button type="button">
                Nina Patel <span>Facilities</span>
              </button>
              <button type="button">
                Maya Chen <span>Operations</span>
              </button>
            </div>
            <Drawer.Close className="button button-primary">
              Save owner
            </Drawer.Close>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
    <p className="demo-help">
      The side panel keeps a short task next to the current workflow.
    </p>
  </div>
);

const PopoverExample = () => {
  const [message, setMessage] = useState("No due date selected.");
  return (
    <div className="demo-stack">
      <Popover.Root modal={false}>
        <Popover.Trigger className="button button-secondary">
          Choose a due date <FiArrowRight aria-hidden="true" />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner className="popup-positioner" sideOffset={6}>
            <Popover.Popup className="popup-panel popover-panel">
              <Popover.Title className="field-label">
                Suggested dates
              </Popover.Title>
              <div className="popover-date-options">
                {["Today", "Tomorrow", "Next Monday"].map((date) => (
                  <Popover.Close
                    className="popup-item"
                    key={date}
                    onClick={() =>
                      setMessage(`Due date set to ${date.toLowerCase()}.`)
                    }
                  >
                    {date}
                  </Popover.Close>
                ))}
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
      <span className="demo-live" role="status">
        {message}
      </span>
    </div>
  );
};

const PreviewCardExample = () => (
  <div className="demo-stack">
    <p className="demo-help">
      Hover or focus the link to preview its destination without leaving this
      page.
    </p>
    <PreviewCard.Root>
      <PreviewCard.Trigger
        className="preview-link"
        href="https://base-ui.com/react/components/preview-card"
        target="_blank"
        rel="noreferrer"
      >
        Base UI Preview Card <FiArrowRight aria-hidden="true" />
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner className="popup-positioner" sideOffset={7}>
          <PreviewCard.Popup className="popup-panel preview-card-popup">
            <span className="eyebrow">Component documentation</span>
            <strong>Preview Card</strong>
            <p>Show a short visual summary before a person follows a link.</p>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  </div>
);

const TooltipExample = () => (
  <Tooltip.Provider delay={350}>
    <div className="demo-inline">
      <Tooltip.Root>
        <Tooltip.Trigger
          className="icon-button"
          aria-label="Request history"
          data-title="Request history"
        >
          <FiInfo aria-hidden="true" />
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner className="popup-positioner" sideOffset={6}>
            <Tooltip.Popup className="tooltip-popup">
              Shows who changed this request and when.
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
      <span className="demo-help">
        Focus or hover the information button. The tooltip adds detail without
        replacing its accessible name.
      </span>
    </div>
  </Tooltip.Provider>
);

export default OverlayExamples;
