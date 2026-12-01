import { useState } from 'react';

import TextSearch from '../components/search/TextSearch';
import DocumentSearch from '../components/search/DocumentSearch';
import DisplaySelectedDocumentTitle from '../components/search/DisplaySelectedDocumentTitle';

import FilterPanel from '../components/filters/FilterPanel';

import ResultCount from '../components/results/ResultCount';
import SearchResults from '../components/results/SearchResults';
import ProjectCardSkeleton from '../components/results/ProjectCardSkeleton';

import './SearchPage.css';

/**
 * Extracts unique keywords from a project.
 */
function getKeywords(project) {
  return [...new Set(
    (project.keywords ?? [])
      .map((item) => item.keyword)
      .filter((keyword) => typeof keyword === 'string')
      .map((keyword) => keyword.trim().toLowerCase())
      .filter(Boolean)
  )];
}

/**
 * Extracts the document type from the file path.
 */
function getDocumentType(project) {
  const fileName = project.file_path?.split(/[\\/]/).pop();

  if (!fileName || !fileName.includes('.')) {
    return '';
  }

  return fileName.split('.').pop().toUpperCase();
}

/**
 * Main search page for SuSearch.
 * Connects text search, document search, filters and project results.
 *
 * @param {Object} props - Component properties.
 * @param {Array} props.results - Projects returned by the search.
 * @param {boolean} props.loading - Indicates if a search is loading.
 * @param {Function} props.onSearch - Starts a search.
 * @param {Function} props.onSelectProject - Opens the selected project.
 * @param {boolean} [props.helpMode=false] - Indicates if contextual help is active.
 * @param {Function} props.onCloseHelp - Closes contextual help mode.
 * 
 */
export default function SearchPage({
  results = [],
  loading = false,
  onSearch,
  onSelectProject,
  helpMode = false,
  onCloseHelp
  
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [selectedDocumentTypes, setSelectedDocumentTypes] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
// Raises selected elements above the overlay and applies a white glow.
  const helpHighlight = helpMode
  ? 'relative z-50 rounded-lg shadow-[0_0_8pt_#fff]'
  : '';
  // Count keywords from the five highest ranked results.
  const keywordCounts = new Map();

  results.slice(0, 5).forEach((project) => {
    getKeywords(project).forEach((word) => {
      keywordCounts.set(
        word,
        (keywordCounts.get(word) ?? 0) + 1
      );
    });
  });

  // Select the 10 most common keywords.
  const keywordOptions = [...keywordCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'sv'))
    .slice(0, 10)
    .map(([word]) => word);

  // Extract available document types.
  const documentTypeOptions = [...new Set(
    results.map(getDocumentType).filter(Boolean)
  )].sort();

  // Match at least one selected value within each filter group.
  const filteredResults = results.filter((project) => {
    const matchesKeyword =
      selectedKeywords.length === 0 ||
      selectedKeywords.some((keyword) =>
        getKeywords(project).includes(keyword)
      );

    const matchesDocumentType =
      selectedDocumentTypes.length === 0 ||
      selectedDocumentTypes.includes(getDocumentType(project));

    return matchesKeyword && matchesDocumentType;
  });

  /**
   * Selects or deselects a keyword.
   */
  const handleKeywordChange = (keyword) => {
    setSelectedKeywords((previous) =>
      previous.includes(keyword)
        ? previous.filter((item) => item !== keyword)
        : [...previous, keyword]
    );
  };

  /**
   * Selects or deselects a document type.
   */
  const handleDocumentTypeChange = (documentType) => {
    setSelectedDocumentTypes((previous) =>
      previous.includes(documentType)
        ? previous.filter((item) => item !== documentType)
        : [...previous, documentType]
    );
  };

  /**
   * Sends the current search values to the parent component.
   */
  const handleSearch = (event) => {
    event?.preventDefault();

    if (!searchTerm.trim() && !selectedDocument) {
      alert('OBS! Ange sökord, mening eller välj ett dokument.');
      return;
    }

    setHasSearched(true);
    handleClearFilters();

    if (onSearch) {
      onSearch({
        query: searchTerm.trim(),
        document: selectedDocument
      });
    }
  };

  /**
   * Resets all selected filters.
   */
  const handleClearFilters = () => {
    setSelectedKeywords([]);
    setSelectedDocumentTypes([]);
  };

  /**
   * Removes the selected document.
   */
  const handleRemoveDocument = () => {
    setSelectedDocument(null);
  };

  return (
    <main className="search-page">
      {/* ADD THE CLASSES TO BE HIGHTLIGHTED - Dims the page when contextual help mode is active. Clicking the overlay closes help mode. */}
      {helpMode && (
      <div
        className="fixed inset-0 z-40 bg-black/50"
        aria-hidden="true"
        onClick={onCloseHelp}
      />
    )}
      <div className="wrap">
        <div className="searchBanner">

          <header className="search-header">
            <h1 id="search-heading" className="search-title">
              Sök efter projekt
            </h1>

            <p className="search-subtitle">
              Hitta information, metoder och erfarenheter från tidigare projekt.
            </p>
          </header>

          <section
            className="search-section"
            aria-labelledby="search-heading"
          >
            <form className="search-bar" onSubmit={handleSearch}>
              <TextSearch
              className={`text-search-input ${helpHighlight}`}
                value={searchTerm} 
                onChange={setSearchTerm}
              />

              <button
                type="submit"
                className={`search-submit-btn ${helpHighlight}`}
                disabled={loading}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 4 4" />
                </svg>

                {loading ? 'Söker...' : 'Sök'}
              </button>
            </form>

            <div className="selected-doc-container">
              <div className= "folder-choice-wrapper">
              <DocumentSearch 
                onFileChange={setSelectedDocument} 
              helpHighlight={helpHighlight}/>
              </div>

              <div className="divider" aria-hidden="true" />

              {selectedDocument && (
                <DisplaySelectedDocumentTitle
                  file={selectedDocument}
                  onRemove={handleRemoveDocument}
                />
              )}
            </div>

            {hasSearched && !loading && (
              <div className="filter-section">
                <FilterPanel
                  selectedKeywords={selectedKeywords}
                  selectedDocumentTypes={selectedDocumentTypes}
                  keywordOptions={keywordOptions}
                  documentTypeOptions={documentTypeOptions}
                  onKeywordChange={handleKeywordChange}
                  onDocumentTypeChange={handleDocumentTypeChange}
                  onClearFilters={handleClearFilters}
                  helpHighlight={helpHighlight}
                />
              </div>
            )}
          </section>
        </div>

        <section
          className="results-section"
          aria-labelledby="results-heading"
        >
          <h2 id="results-heading">
            Sökresultat
          </h2>

          {!loading && hasSearched && (
            <ResultCount count={filteredResults.length} />
          )}

          {loading ? (
            <div role="status">
              <span className="sr-only">
                Söker efter projekt...
              </span>

              <div className="search-results" aria-hidden="true">
                <div className="project-list">
                  {[0, 1, 2].map((index) => (
                    <ProjectCardSkeleton key={index} />
                  ))}
                </div>
              </div>
            </div>
          ) : filteredResults.length > 0 ? (
            <SearchResults
              results={filteredResults}
              onSelectProject={onSelectProject}
              helpHighlight={helpHighlight}
            />
          ) : (
            <p role="status">
              {hasSearched
                ? 'Inga projekt hittades. Försök med andra sökord eller filter.'
                : 'Sök efter projekt för att se resultat.'}
            </p>
          )}
        </section>

      </div>
    </main>
  );
}