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
 */
export default function SearchPage({
  results = [],
  loading = false,
  onSearch,
  onShowAll,
  onSelectProject
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [selectedDocumentTypes, setSelectedDocumentTypes] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const searchWords = [
    submittedSearch.trim().toLowerCase(),
    ...submittedSearch.toLowerCase().split(/\s+/)
  ].filter(Boolean);

  // Count keywords from the ten highest ranked results.
  const keywordCounts = new Map();

  results.slice(0, 10).forEach((project) => {
    const seen = new Set();

    (project.keywords ?? []).forEach((item) => {
      if (typeof item.keyword !== 'string') return;

      const word = item.keyword.trim().toLowerCase();

      if (!word || searchWords.includes(word) || seen.has(word)) {
        return;
      }

      seen.add(word);

      const current = keywordCounts.get(word) ?? {
        count: 0,
        score: 0
      };

      current.count += 1;
      current.score += Number.isFinite(item.score) ? item.score : 1;

      keywordCounts.set(word, current);
    });
  });

  // Rank keywords by frequency and YAKE score.
  const keywordOptions = [...keywordCounts.entries()]
    .sort((a, b) =>
      b[1].count - a[1].count ||
      a[1].score / a[1].count - b[1].score / b[1].count
    )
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

    if (!searchTerm.trim()) {
      alert('OBS! Ange sökord, mening.');
      return;
    }

    setSubmittedSearch(searchTerm.trim());
    setSelectedDocument(null);
    setHasSearched(true);
    handleClearFilters();

    if (onSearch) {
      onSearch({
        query: searchTerm.trim(),
      });
    }
  };

  /**
   * Starts a document search when file is selected.
   */
  const handleDocumentSearch = (file) => {
    if (!file || loading) {
      return;
    }

    setSelectedDocument(file);
    setSearchTerm('');
    setSubmittedSearch('');
    setHasSearched(true);
    handleClearFilters();

    if (onSearch) {
      onSearch({
        document: file
      });
    }
  }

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

  const handleShowAllClick = () => {
    setSearchTerm('');
    setSubmittedSearch('');
    setSelectedDocument(null);
    setHasSearched(true);
    handleClearFilters();

    if (onShowAll) {
      onShowAll();
    }
  };

  return (
    <main className="search-page">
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
                value={searchTerm}
                onChange={setSearchTerm}
              />

              <button
                type="submit"
                className="search-submit-btn"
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
              <div className="folder-choice-wrapper">
                <DocumentSearch onFileChange={handleDocumentSearch} />
              </div>
              <button className="search-submit-btn" type="button" onClick={handleShowAllClick} disabled={loading}>
                Visa alla dokument
              </button>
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
                />
              </div>
            )}
            {!loading && hasSearched && (
              <ResultCount count={filteredResults.length} />
            )}
          </section>
        </div>

        <section
          className="results-section"
          aria-labelledby="results-heading"
        >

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
              searchWords={searchWords}
              onSelectProject={onSelectProject}
            />
          ) : (
            <p role="status" className="mt-12 w-full px-2 font-bold text-center sm:px-6">
              {hasSearched
                ? 'Inga projekt hittades. Försök med andra sökord eller filter.'
                : ' '}
            </p>
          )}
        </section>

      </div>
    </main>
  );
}