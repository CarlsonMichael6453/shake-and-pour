import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="page empty-state">
      <h1>That glass isn't on the menu.</h1>
      <p>The drink may have been renamed, or the link is missing a step.</p>
      <Link to="/" className="button">
        Back to the bar
      </Link>
    </div>
  );
}
