// RequestsPage.jsx: Filters the local queue and opens URL-backed request reviews.
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@base-ui/react/button";
import { Dialog } from "@base-ui/react/dialog";
import { Field } from "@base-ui/react/field";
import { Input } from "@base-ui/react/input";
import { Menu } from "@base-ui/react/menu";
import { Select } from "@base-ui/react/select";
import {
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiMoreHorizontal,
  FiSearch,
  FiX,
} from "react-icons/fi";

import PageHeading from "../components/ui/PageHeading.jsx";
import { requestOwners, requestStatuses } from "../data/requests.js";

const RequestsPage = ({ requests, setRequests }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchText, setSearchText] = useState("");
  const statusFilter = searchParams.get("status") ?? "All statuses";
  const selectedRequestId = searchParams.get("request");

  const visibleRequests = useMemo(
    () =>
      requests.filter((request) => {
        const matchesStatus =
          statusFilter === "All statuses" || request.status === statusFilter;
        const searchValue =
          `${request.id} ${request.title} ${request.requester} ${request.team}`.toLowerCase();
        return (
          matchesStatus && searchValue.includes(searchText.trim().toLowerCase())
        );
      }),
    [requests, searchText, statusFilter],
  );

  const setFilter = (nextStatus) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (nextStatus === "All statuses") {
          next.delete("status");
        } else {
          next.set("status", nextStatus);
        }
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };

  const setRequestInUrl = (requestId, open) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (open) {
          next.set("request", requestId);
        } else if (next.get("request") === requestId) {
          next.delete("request");
        }
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };

  const updateRequest = (requestId, changes) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === requestId
          ? { ...request, ...changes, updated: "Just now" }
          : request,
      ),
    );
  };

  return (
    <div className="page-stack requests-page">
      <PageHeading
        eyebrow="Request queue"
        title="Requests"
        description="Search by a request, person, or team, then review its status and owner."
      />

      <section
        className="request-toolbar panel"
        aria-label="Request search and filter"
      >
        <div className="request-filters">
          <Field.Root className="field-control">
            <Field.Label className="field-label">Search requests</Field.Label>
            <div className="search-input-wrap">
              <FiSearch aria-hidden="true" />
              <Input
                className="text-input"
                type="search"
                placeholder="Search by title, ID, person, or team"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
            </div>
            <Field.Description className="field-help">
              Matches request IDs, titles, requesters, and teams.
            </Field.Description>
          </Field.Root>
          <Field.Root className="field-control">
            <Field.Label className="field-label">Filter by status</Field.Label>
            <Select.Root
              value={statusFilter}
              onValueChange={setFilter}
              modal={false}
            >
              <Select.Trigger
                className="select-trigger"
                aria-label="Filter by status"
              >
                <Select.Value />
                <Select.Icon aria-hidden="true">
                  <FiChevronDown />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner className="popup-positioner" sideOffset={6}>
                  <Select.Popup className="popup-panel">
                    <Select.List>
                      {requestStatuses.map((status) => (
                        <Select.Item
                          className="popup-item"
                          key={status}
                          value={status}
                        >
                          <Select.ItemText>{status}</Select.ItemText>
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
          </Field.Root>
        </div>
        <p className="request-count" aria-live="polite">
          <strong>
            {visibleRequests.length}{" "}
            {visibleRequests.length === 1 ? "request" : "requests"}
          </strong>{" "}
          {statusFilter === "All statuses"
            ? "across the full queue"
            : `with status ${statusFilter}`}
        </p>
      </section>

      {visibleRequests.length ? (
        <section className="request-results" aria-label="Matching requests">
          {visibleRequests.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              open={selectedRequestId === request.id}
              onOpenChange={(open) => setRequestInUrl(request.id, open)}
              onUpdate={(changes) => updateRequest(request.id, changes)}
            />
          ))}
        </section>
      ) : (
        <div className="empty-state panel">
          <strong>No matching requests</strong>
          <p>Change the search text or status filter to see more work.</p>
          <Button
            className="button button-secondary"
            onClick={() => {
              setSearchText("");
              setFilter("All statuses");
            }}
          >
            Clear filters <FiArrowRight aria-hidden="true" />
          </Button>
        </div>
      )}
    </div>
  );
};

const RequestCard = ({ request, open, onOpenChange, onUpdate }) => (
  <article className="request-card">
    <div className="request-card-main">
      <span className="request-id">{request.id}</span>
      <h2>{request.title}</h2>
      <p>
        {request.requester} / {request.team} / Updated {request.updated}
      </p>
    </div>
    <div className="request-card-meta">
      <span
        className={`status-tag status-${request.status.toLowerCase().replaceAll(" ", "-")}`}
      >
        {request.status}
      </span>
      <span className="owner-label">Owner: {request.owner}</span>
    </div>
    <Dialog.Root open={open} modal="trap-focus" onOpenChange={onOpenChange}>
      <div className="request-card-actions">
        <Menu.Root modal={false}>
          <Menu.Trigger
            className="icon-button"
            aria-label={`More actions for ${request.id}`}
            data-title={`Actions for ${request.id}`}
          >
            <FiMoreHorizontal aria-hidden="true" />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner className="popup-positioner" sideOffset={5}>
              <Menu.Popup className="popup-panel action-menu">
                <Menu.Item
                  className="popup-item"
                  onClick={() => onUpdate({ status: "In progress" })}
                >
                  Set in progress
                </Menu.Item>
                <Menu.Item
                  className="popup-item"
                  onClick={() => onUpdate({ status: "Complete" })}
                >
                  Mark complete
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <Dialog.Trigger className="button button-secondary compact-button">
          Review <FiArrowRight aria-hidden="true" />
        </Dialog.Trigger>
      </div>

      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Popup className="dialog-popup request-dialog">
          <div className="dialog-heading">
            <div>
              <span className="eyebrow">
                {request.id} / {request.team}
              </span>
              <Dialog.Title className="dialog-title">
                {request.title}
              </Dialog.Title>
            </div>
            <Dialog.Close
              className="icon-button"
              aria-label="Close request details"
              data-title="Close"
            >
              <FiX aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="dialog-description">
            {request.description}
          </Dialog.Description>
          <dl className="request-detail-list">
            <div>
              <dt>Requested by</dt>
              <dd>{request.requester}</dd>
            </div>
            <div>
              <dt>Current status</dt>
              <dd>{request.status}</dd>
            </div>
            <div>
              <dt>Current owner</dt>
              <dd>{request.owner}</dd>
            </div>
          </dl>
          <div className="dialog-actions">
            <Select.Root
              value={request.owner}
              onValueChange={(owner) => onUpdate({ owner })}
              modal={false}
            >
              <Select.Trigger
                className="select-trigger owner-select"
                aria-label={`Assign owner for ${request.id}`}
              >
                <Select.Value />
                <Select.Icon aria-hidden="true">
                  <FiChevronDown />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner className="popup-positioner" sideOffset={6}>
                  <Select.Popup className="popup-panel">
                    <Select.List>
                      {requestOwners.map((owner) => (
                        <Select.Item
                          className="popup-item"
                          key={owner}
                          value={owner}
                        >
                          <Select.ItemText>{owner}</Select.ItemText>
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
            <Button
              className="button button-primary"
              onClick={() => onUpdate({ status: "Complete" })}
            >
              Mark complete
            </Button>
          </div>
          <Dialog.Close className="button button-text dialog-done">
            Close details
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  </article>
);

export default RequestsPage;
