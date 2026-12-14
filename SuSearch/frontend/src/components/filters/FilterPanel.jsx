
import { useState } from 'react';
import KeywordFilter from './KeywordFilter';
import DocumentTypeFilter from './DocumentTypeFilter';
import ActiveFilters from './ActiveFilters';
import './FilterPanel.css';

/**
 * Displays the available filters and selected values.
 */
export default function FilterPanel({
  selectedKeywords = [],
  selectedActors = [],
  selectedProjects = [],
  excludedProjects = [],
  disabledFilters = [],
  selectedDocumentTypes = [],
  keywordOptions = [],
  actorOptions = [],
  projectOptions = [],
  documentTypeOptions = [],
  onKeywordChange,
  onActorChange,
  onProjectChange,
  onProjectExclude,
  onKeywordDisable,
  onActorDisable,
  onDocumentTypeChange,
  onClearFilters
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <section
      className="filter-panel"
      aria-labelledby="filter-heading"
    >
      <div className="filter-header">
        <div className="filter-heading-group">
          <div className="filter-icon-container">
            <img
              className="filter-icon"
              src="/images/filter.svg"
              alt=""
              aria-hidden="true"
            />
          </div>

          <div>
            <h2 id="filter-heading" className="filter-title">
              Filtrera sökresultat
            </h2>

            <p className="filter-subtitle">
              Anpassa vilka dokument du vill se.
            </p>
          </div>
        </div>

        <div className="filter-header-actions">
          <button
            className="clear-button"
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

          <button
            className="clear-button filter-toggle-button"
            type="button"
            onClick={() => setIsExpanded((previous) => !previous)}
            aria-expanded={isExpanded}
            aria-controls="filter-options"
          >
            {isExpanded ? 'Dölj filter' : 'Visa filter'}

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
              <path
                d={isExpanded ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'}
              />
            </svg>
          </button>
        </div>
      </div>

      <div id="filter-options" hidden={!isExpanded}>
        <div className="filter-legend">
          <span className="filter-legend-item">
            <span
              className="legend-symbol legend-check"
              aria-hidden="true"
            >
              ✓
            </span>
            Visa matchande dokument
          </span>

          <span className="filter-legend-item">
            <span className="legend-symbol" aria-hidden="true">
              ×
            </span>
            Dölj matchande dokument
          </span>

          <span className="filter-legend-item">
            <span className="legend-symbol" aria-hidden="true">
              ↶
            </span>
            Sluta dölja
          </span>
        </div>

        <div className="filter-content">
          <KeywordFilter
            title="Nyckelord"
            selectedKeywords={selectedKeywords}
            disabledFilters={disabledFilters}
            options={keywordOptions}
            onChange={onKeywordChange}
            onDisable={onKeywordDisable}
          />

          <KeywordFilter
            title="Personer och organisationer"
            selectedKeywords={selectedActors}
            disabledFilters={disabledFilters}
            options={actorOptions}
            onChange={onActorChange}
            onDisable={onActorDisable}
          />

          {projectOptions.length > 0 && (
            <KeywordFilter
              title="Projekt"
              selectedKeywords={selectedProjects}
              disabledFilters={excludedProjects}
              options={projectOptions}
              onChange={onProjectChange}
              onDisable={onProjectExclude}
            />
          )}

          <DocumentTypeFilter
            selectedDocumentTypes={selectedDocumentTypes}
            options={documentTypeOptions}
            onChange={onDocumentTypeChange}
          />
        </div>
      </div>

      <ActiveFilters
        selectedKeywords={selectedKeywords}
        selectedActors={selectedActors}
        selectedProjects={selectedProjects}
        disabledFilters={[
          ...disabledFilters,
          ...excludedProjects.map((project) => `Projekt: ${project}`)
        ]}
        selectedDocumentTypes={selectedDocumentTypes}
        onKeywordRemove={onKeywordChange}
        onActorRemove={onActorChange}
        onProjectRemove={onProjectChange}
        onDocumentTypeRemove={onDocumentTypeChange}
      />
    </section>
  );
}
