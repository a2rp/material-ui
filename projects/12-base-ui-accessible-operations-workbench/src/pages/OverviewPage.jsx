// OverviewPage.jsx: Summarizes the queue and links each count to its filtered work.
import { NavLink } from "react-router-dom";
import { Button } from "@base-ui/react/button";
import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiInbox,
  FiUsers,
} from "react-icons/fi";

import MetricCard from "../components/ui/MetricCard.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";

const OverviewPage = ({ requests }) => {
  const openCount = requests.filter(
    (request) => request.status !== "Complete",
  ).length;
  const reviewCount = requests.filter(
    (request) => request.status === "Needs review",
  ).length;
  const inProgressCount = requests.filter(
    (request) => request.status === "In progress",
  ).length;
  const completeCount = requests.filter(
    (request) => request.status === "Complete",
  ).length;
  const latestRequests = requests.slice(0, 4);

  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="Operations workspace"
        title="Keep team requests moving"
        description="Triage incoming work, assign a clear owner, and leave each request with a useful next step."
        icon={FiInbox}
        action={
          <Button
            className="button button-primary"
            nativeButton={false}
            render={<NavLink to="/preferences" />}
          >
            <FiArrowRight aria-hidden="true" />
            Start a request
          </Button>
        }
      />

      <section className="metric-grid" aria-label="Request queue summary">
        <MetricCard
          label="Open requests"
          value={openCount}
          detail="Waiting for a next step"
          icon={FiInbox}
          tone="green"
        />
        <MetricCard
          label="Needs review"
          value={reviewCount}
          detail="Ready for an owner decision"
          icon={FiClock}
          tone="amber"
        />
        <MetricCard
          label="In progress"
          value={inProgressCount}
          detail="Assigned to a teammate"
          icon={FiUsers}
          tone="blue"
        />
        <MetricCard
          label="Complete"
          value={completeCount}
          detail="Closed with a result"
          icon={FiCheckCircle}
          tone="plum"
        />
      </section>

      <section className="overview-grid">
        <article className="panel queue-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent requests</h2>
              <p>Open a request to review its details or change its owner.</p>
            </div>
            <Button
              className="button button-text"
              nativeButton={false}
              render={<NavLink to="/requests" />}
            >
              All requests <FiArrowRight aria-hidden="true" />
            </Button>
          </div>

          <div className="request-list">
            {latestRequests.map((request) => (
              <NavLink
                className="request-list-row"
                key={request.id}
                to={`/requests?status=All%20statuses&request=${request.id}`}
              >
                <span
                  className="request-priority-dot"
                  data-priority={request.priority}
                />
                <span className="request-list-copy">
                  <strong>{request.title}</strong>
                  <small>
                    {request.id} · {request.requester} · {request.team}
                  </small>
                </span>
                <span
                  className={`status-tag status-${request.status.toLowerCase().replaceAll(" ", "-")}`}
                >
                  {request.status}
                </span>
              </NavLink>
            ))}
          </div>
        </article>

        <aside className="panel workflow-panel">
          <span className="eyebrow">A small, repeatable workflow</span>
          <h2>From intake to a clear result</h2>
          <ol className="workflow-steps">
            <li>
              <span>01</span>
              <div>
                <strong>Capture</strong>
                <small>Use one labeled form to describe the request.</small>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Assign</strong>
                <small>Choose a team and owner from known options.</small>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Review</strong>
                <small>
                  Update the status and leave the next step visible.
                </small>
              </div>
            </li>
          </ol>
          <Button
            className="button button-secondary"
            nativeButton={false}
            render={<NavLink to="/patterns" />}
          >
            Explore Base UI patterns <FiArrowRight aria-hidden="true" />
          </Button>
        </aside>
      </section>

      <section className="overview-note" aria-label="Demo information">
        <div>
          <span className="eyebrow">Demo workspace</span>
          <p>
            Records are fictional. Changes stay in memory and reset when the
            page refreshes.
          </p>
        </div>
        <Button
          className="button button-text"
          nativeButton={false}
          render={<NavLink to="/guide" />}
        >
          How this demo works <FiArrowRight aria-hidden="true" />
        </Button>
      </section>
    </div>
  );
};

export default OverviewPage;
