import { useState } from 'react';
import KeywordFilter from './KeywordFilter';
import DocumentTypeFilter from './DocumentTypeFilter';
import ActiveFilters from './ActiveFilters';
import './FilterPanel.css';

/**
 * Displays the filter panel and manages keyword
 * and document type filters.
 */
export default function FilterPanel({
  keyword,
  documentType,
  keywordOptions = [],
  documentTypeOptions = [],
  onKeywordChange,
  onDocumentTypeChange,
  onClearFilters
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="filter-line">
        <button
          className="filter-button"
          type="button"
          aria-expanded={isOpen}
          aria-controls="filterPanel"
          onClick={() => setIsOpen(!isOpen)}
        >
          <img
            className="filter-icon"
            src="/images/filter.svg"
            alt=""
            aria-hidden="true"
          />

          <span>Filtrera</span>
        </button>

        <ActiveFilters
          keyword={keyword}
          documentType={documentType}
        />
      </div>

      <div
        className={`filter-panel ${isOpen ? 'open' : ''}`}
        id="filterPanel"
      >
        <div className="filter-grid">
          <KeywordFilter
            value={keyword}
            options={keywordOptions}
            onChange={onKeywordChange}
          />

          <DocumentTypeFilter
            value={documentType}
            options={documentTypeOptions}
            onChange={onDocumentTypeChange}
          />
        </div>

        <div className="filter-actions">
          <button
            className="clear-button"
            type="button"
            onClick={onClearFilters}
          >
            Nollställ
          </button>
        </div>
      </div>
    </>
  );
}