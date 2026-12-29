// FeedbackExamples.jsx: Shows status, completion, a person fallback, and a toast.
import { Button } from "@base-ui/react/button";
import { Avatar } from "@base-ui/react/avatar";
import { Meter } from "@base-ui/react/meter";
import { Progress } from "@base-ui/react/progress";
import { Toast } from "@base-ui/react/toast";
import { FiCheck, FiX } from "react-icons/fi";

const FeedbackExamples = ({ itemId }) => {
  switch (itemId) {
    case "avatar":
      return <AvatarExample />;
    case "meter":
      return <MeterExample />;
    case "progress":
      return <ProgressExample />;
    case "toast":
      return (
        <Toast.Provider>
          <ToastExample />
        </Toast.Provider>
      );
    default:
      return <p className="demo-help">Choose a feedback example.</p>;
  }
};

const AvatarExample = () => (
  <div className="demo-inline avatar-example">
    <Avatar.Root className="avatar-root">
      <Avatar.Fallback className="avatar-fallback" delay={0}>
        NP
      </Avatar.Fallback>
    </Avatar.Root>
    <div>
      <strong>Nina Patel</strong>
      <span className="demo-help">
        This demo has no profile photo, so the readable initials fallback
        appears.
      </span>
    </div>
  </div>
);

const MeterExample = () => (
  <Meter.Root className="meter-root" value={6} min={0} max={10}>
    <div className="meter-label-row">
      <Meter.Label className="field-label">Team capacity used</Meter.Label>
      <Meter.Value className="meter-value" />
    </div>
    <Meter.Track className="meter-track">
      <Meter.Indicator className="meter-indicator" />
    </Meter.Track>
    <p className="demo-help">
      A meter reports the current amount. It does not imply a task is running.
    </p>
  </Meter.Root>
);

const ProgressExample = () => (
  <Progress.Root className="progress-root" value={72}>
    <div className="meter-label-row">
      <Progress.Label className="field-label">
        Requests reviewed this week
      </Progress.Label>
      <Progress.Value className="meter-value" />
    </div>
    <Progress.Track className="meter-track">
      <Progress.Indicator className="progress-indicator" />
    </Progress.Track>
    <p className="demo-help">
      Progress describes movement toward a known amount of work.
    </p>
  </Progress.Root>
);

const ToastExample = () => {
  const toastManager = Toast.useToastManager();
  return (
    <div className="demo-stack">
      <Button
        className="button button-primary"
        onClick={() =>
          toastManager.add({
            title: "Request saved",
            description: "The local request queue has been updated.",
          })
        }
      >
        <FiCheck aria-hidden="true" /> Save request
      </Button>
      <p className="demo-help">
        A toast confirms the result and lets the user keep working.
      </p>
      <Toast.Portal>
        <Toast.Viewport className="toast-viewport">
          {toastManager.toasts.map((toast) => (
            <Toast.Root className="toast-card" key={toast.id} toast={toast}>
              <Toast.Content className="toast-content">
                <div>
                  <Toast.Title className="toast-title" />
                  <Toast.Description className="toast-description" />
                </div>
                <Toast.Close
                  className="icon-button"
                  aria-label="Dismiss notification"
                  data-title="Dismiss"
                >
                  <FiX aria-hidden="true" />
                </Toast.Close>
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </Toast.Portal>
    </div>
  );
};

export default FeedbackExamples;
