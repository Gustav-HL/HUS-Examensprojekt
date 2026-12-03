import './ActiveFilters.css';

/**
 * Displays active filters and allows individual removal.
 */
export default function ActiveFilters({
  selectedKeywords = [],
  selectedDocumentTypes = [],
  onKeywordRemove,
  onDocumentTypeRemove
}) {
  const count =
    selectedKeywords.length + selectedDocumentTypes.length;

  return (
    <div className="active-filters">
      <div className="active-filters-header">
        <span
          className={`filter-status-dot ${count > 0 ? 'is-active' : ''}`}
          aria-hidden="true"
        />

        <span className="active-filter-count" role="status">
          {count === 0
            ? 'Inga filter valda'
            : `${count} ${count === 1 ? 'aktivt filter' : 'aktiva filter'}`}
        </span>
      </div>

      {count > 0 && (
        <div className="active-filter-list">
          {selectedKeywords.map((keyword) => (
            <button
              key={`keyword-${keyword}`}
              className="active-filter-tag"
              type="button"
              onClick={() => onKeywordRemove(keyword)}
              aria-label={`Ta bort nyckelord: ${keyword}`}
            >
              <span className="active-filter-value">
                {keyword}
              </span>

              <span
                className="remove-filter-icon"
                aria-hidden="true"
              >
                ×
              </span>
            </button>
          ))}

          {selectedDocumentTypes.map((type) => (
            <button
              key={`type-${type}`}
              className="active-filter-tag"
              type="button"
              onClick={() => onDocumentTypeRemove(type)}
              aria-label={`Ta bort dokumenttyp: ${type}`}
            >
              <span className="active-filter-value">
                {type}
              </span>

              <span
                className="remove-filter-icon"
                aria-hidden="true"
              >
                ×
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}