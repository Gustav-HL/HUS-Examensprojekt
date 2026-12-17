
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
  excludedProjects = [],
  onExcludedFilterRemove,
  onExcludedProjectRemove,
  onKeywordRemove,
  onActorRemove,
  onProjectRemove,
  onDocumentTypeRemove,
  onClearFilters
}) {
  const count =
    selectedKeywords.length +
    selectedActors.length +
    selectedProjects.length +
    selectedDocumentTypes.length;

  const totalCount =
    count +
    disabledFilters.length +
    excludedProjects.length;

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
        </span>
      </div>

      {totalCount > 0 && (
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

          {disabledFilters.map((value) => (
            <button
              key={`excluded-${value}`}
              className="active-filter-tag active-filter-tag--excluded"
              type="button"
              onClick={() => onExcludedFilterRemove(value)}
              title={`Ta bort exkluderande filter: ${value}`}
              aria-label={`Ta bort exkluderande filter: ${value}`}
            >
              <span className="active-filter-value">
                − {value}
              </span>

              <span className="remove-filter-icon" aria-hidden="true">
                ×
              </span>
            </button>
          ))}

          {excludedProjects.map((project) => (
            <button
              key={`excluded-project-${project}`}
              className="active-filter-tag active-filter-tag--excluded"
              type="button"
              onClick={() => onExcludedProjectRemove(project)}
              title={`Ta bort exkluderande projektfilter: ${project}`}
              aria-label={`Ta bort exkluderande projektfilter: ${project}`}
            >
              <span className="active-filter-value">
                − {project}
              </span>

              <span className="remove-filter-icon" aria-hidden="true">
                ×
              </span>
            </button>
          ))}

          <button
            className="clear-button active-filters-clear"
            type="button"
            onClick={onClearFilters}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 1 3 6.7" />
              <path d="M3 4v8h8" />
            </svg>

            Rensa alla filter
          </button>
        </div>
      )}
    </div>
  );
}
