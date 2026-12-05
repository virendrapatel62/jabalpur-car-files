import { Link } from "react-router-dom";
import PageMeta from "../components/seo/PageMeta";

export default function NotFound() {
  return (
    <div className="page-wrap py-20">
      <PageMeta
        title="Page not found"
        path="/404"
        description="This page is not part of the Jabalpur Car Files case record."
      />
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-4xl text-paper md:text-5xl">This page is not in the case file.</h1>
      <p className="mt-4 max-w-xl text-muted">The address does not match a page or a known event id.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">
          Home
        </Link>
        <Link to="/timeline" className="btn-ghost">
          Timeline
        </Link>
      </div>
    </div>
  );
}
