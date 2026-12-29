// PageHeading.jsx: Aligns a route title, optional icon, description, and action.
const PageHeading = ({ eyebrow, title, description, icon: Icon, action }) => (
  <div className="page-heading">
    <div className="page-heading-main">
      {Icon ? (
        <span className="page-heading-icon">
          <Icon aria-hidden="true" />
        </span>
      ) : null}
      <div className="page-heading-copy">
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
    {action ? <div className="page-heading-action">{action}</div> : null}
  </div>
);

export default PageHeading;
