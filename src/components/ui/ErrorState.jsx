export default function ErrorState({ message, onRetry }) {
  return (
    <div className="page-wrap py-24" role="alert">
      <p className="eyebrow">Could not open the file</p>
      <h1 className="mt-3 font-display text-4xl text-paper">The case records did not load.</h1>
      <p className="mt-4 max-w-xl text-muted">
        {message || "Check that the JSON files in public/data are available, then try again."}
      </p>
      {onRetry ? (
        <button type="button" className="btn-primary mt-6" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
}
