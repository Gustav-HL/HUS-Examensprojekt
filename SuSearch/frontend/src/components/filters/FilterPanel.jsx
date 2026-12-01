import KeywordFilter from './KeywordFilter';
import DocumentTypeFilter from './DocumentTypeFilter';
import ActiveFilters from './ActiveFilters';
import './FilterPanel.css';

/**
 * Displays the available filters and selected values.
 */
export default function FilterPanel({
  selectedKeywords = [],
  selectedDocumentTypes = [],
  keywordOptions = [],
  documentTypeOptions = [],
  onKeywordChange,
  onDocumentTypeChange,
  onClearFilters,
  helpHighlight = ''
}) {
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
              Välj ett eller flera alternativ för att begränsa sökresultaten.
            </p>
          </div>
        </div>

        <button
          className={`clear-button ${helpHighlight}`}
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

          Nollställ
        </button>
      </div>
      
      <div className={`filter-content ${helpHighlight} ${
        helpHighlight ? 'bg-white dark:bg-navy' : ''
        }`}>
        <KeywordFilter
          selectedKeywords={selectedKeywords}
          options={keywordOptions}
          onChange={onKeywordChange}
        />

        <DocumentTypeFilter
          selectedDocumentTypes={selectedDocumentTypes}
          options={documentTypeOptions}
          onChange={onDocumentTypeChange}
        />
      </div>

      <ActiveFilters
        selectedKeywords={selectedKeywords}
        selectedDocumentTypes={selectedDocumentTypes}
        onKeywordRemove={onKeywordChange}
        onDocumentTypeRemove={onDocumentTypeChange}
      />
    </section>
  );
}