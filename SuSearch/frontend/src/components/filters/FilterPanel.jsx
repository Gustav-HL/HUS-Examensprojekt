
import { useState } from 'react';
import KeywordFilter from './KeywordFilter';
import DocumentTypeFilter from './DocumentTypeFilter';
import ActiveFilters from './ActiveFilters';
import YearFilter from './YearFilter';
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
  onClearFilters,
  selectedYearRange = null,
  yearOptions = [],
  onYearRangeChange,
  includeUndated = true,
  onIncludeUndatedChange,
  hasUndated = false,
  
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <section
      className="filter-panel"
      aria-labelledby="filter-heading"
    >
    <button
      className="filter-header"
      type="button"
      onClick={() => setIsExpanded((previous) => !previous)}
      aria-expanded={isExpanded}
      aria-controls="filter-options"
      aria-labelledby="filter-heading"
    >
      <span className="filter-heading-group">
        <span className="filter-icon-container">
          <svg
            className="filter-icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 4h16l-6 7v7l-4 2v-9L4 4z" />
          </svg>
        </span>

        <span>
          <span id="filter-heading" className="filter-title">
            Filtrera sökresultat
          </span>

          <span className="filter-subtitle">
            Klicka på ett nyckelord för att visa matchande
            sökträffar. Dubbelklicka på det för att
            exkludera träffar som matchar nyckelordet.
          </span>
        </span>
      </span>

      <svg
        className={`filter-chevron ${isExpanded ? 'is-expanded' : ''}`}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

      <div id="filter-options" className={`filter-options ${isExpanded ? 'is-expanded' : ''}`} aria-hidden={!isExpanded}>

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
          <YearFilter
            title="År"
            selectedRange={selectedYearRange}
            options={yearOptions}
            onChange={onYearRangeChange}
            includeUndated={includeUndated}
            onIncludeUndatedChange={onIncludeUndatedChange}
            hasUndated={hasUndated}
          />
        </div>
      </div>

      <ActiveFilters
        selectedKeywords={selectedKeywords}
        selectedActors={selectedActors}
        selectedProjects={selectedProjects}
        disabledFilters={disabledFilters}
        excludedProjects={excludedProjects}
        onExcludedFilterRemove={(value) => {
          if (actorOptions.includes(value)) {
            onActorDisable(value);
          } else {
            onKeywordDisable(value);
          }
        }}
        onExcludedProjectRemove={onProjectExclude}
        selectedDocumentTypes={selectedDocumentTypes}
        onKeywordRemove={onKeywordChange}
        onActorRemove={onActorChange}
        onProjectRemove={onProjectChange}
        onDocumentTypeRemove={onDocumentTypeChange}
        onClearFilters={onClearFilters}
      />
    </section>
  );
}
