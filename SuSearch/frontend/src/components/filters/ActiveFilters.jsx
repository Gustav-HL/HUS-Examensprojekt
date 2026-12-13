
import './ActiveFilters.css';

/**
 * Displays active filters and allows individual removal.
 */
export default function ActiveFilters({
  selectedKeywords = [],
  selectedActors = [],
  selectedProjects = [],
  disabledFilters = [],
  selectedDocumentTypes = [],
  onKeywordRemove,
  onActorRemove,
  onProjectRemove,
  onDocumentTypeRemove
}) {
  const count =
    selectedKeywords.length +
    selectedActors.length +
    selectedProjects.length +
    selectedDocumentTypes.length;

  const totalCount = count + disabledFilters.length;

  return (
    <div className="active-filters">
      <div className="active-filters-header">
        <span
          className={`filter-status-dot ${totalCount > 0 ? 'is-active' : ''}`}
          aria-hidden="true"
        />

        <span className="active-filter-count" role="status">
          {totalCount === 0
            ? 'Inga filter valda'
            : `${totalCount} ${totalCount === 1 ? 'aktivt filter' : 'aktiva filter'}`}

          {disabledFilters.length > 0 && (
            <> · Döljer dokument som matchar: {disabledFilters.join(', ')}</>
          )}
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
              title={`Ta bort filter: ${keyword}`}
              aria-label={`Ta bort filter: ${keyword}`}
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

          {selectedActors.map((actor) => (
            <button
              key={`actor-${actor}`}
              className="active-filter-tag"
              type="button"
              onClick={() => onActorRemove(actor)}
              title={`Ta bort filter: ${actor}`}
              aria-label={`Ta bort filter: ${actor}`}
            >
              <span className="active-filter-value">
                {actor}
              </span>

              <span
                className="remove-filter-icon"
                aria-hidden="true"
              >
                ×
              </span>
            </button>
          ))}

          {selectedProjects.map((project) => (
            <button
              key={`project-${project}`}
              className="active-filter-tag"
              type="button"
              onClick={() => onProjectRemove(project)}
              title={`Ta bort projektfilter: ${project}`}
              aria-label={`Ta bort projektfilter: ${project}`}
            >
              <span className="active-filter-value">
                {project}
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
              title={`Ta bort filter: ${type}`}
              aria-label={`Ta bort filter: ${type}`}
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
