// NotFoundPage.jsx: Gives an unknown route a clear way back into the workbench.
import { NavLink } from "react-router-dom";
import { Button } from "@base-ui/react/button";
import { FiArrowLeft, FiSearch } from "react-icons/fi";

const NotFoundPage = () => (
  <section className="not-found-panel panel">
    <span className="not-found-icon">
      <FiSearch aria-hidden="true" />
    </span>
    <span className="eyebrow">Page not found</span>
    <h1>This route is not in the workbench</h1>
    <p>Use one of the main pages to return to the request queue.</p>
    <Button
      className="button button-primary"
      nativeButton={false}
      render={<NavLink to="/" />}
    >
      <FiArrowLeft aria-hidden="true" /> Back to overview
    </Button>
  </section>
);

export default NotFoundPage;
