import './ResultCount.css';

/**
 * Displays the search status and number of matching documents.
 */
export default function ResultCount({ count = 0, loading = false }) {
  return (
    <div className="result-count-box" role="status" aria-atomic="true">
      <h2 className="result-count-title">
        {loading
          ? 'Letar HUT...'
          : count > 0
            ? 'Sök Resultat'
            : 'Inga dokument hittades.'}
      </h2>

      {!loading && (
        <span className="result-count-number">
          {count} {count === 1 ? 'sökträff' : 'sökträffar'}
        </span>
      )}

      {!loading && count === 0 && (
        <p className="result-count-message">
          Försök med andra sökord eller filter.
        </p>
      )}
    </div>
  );
}