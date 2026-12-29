// RouteLoading.jsx: Keeps lazy route loading out of page flow with a spinner only.
const RouteLoading = () => (
  <div className="route-loading" role="status" aria-label="Loading page">
    <span className="loading-spinner" aria-hidden="true" />
  </div>
);

export default RouteLoading;
