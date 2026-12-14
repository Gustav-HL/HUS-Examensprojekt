
import { useState } from 'react';
import TextSearch from '../components/search/TextSearch';
import DocumentSearch from '../components/search/DocumentSearch';
import DisplaySelectedDocumentTitle from '../components/search/DisplaySelectedDocumentTitle';
import FilterPanel from '../components/filters/FilterPanel';
import ResultCount from '../components/results/ResultCount';
import SearchResults from '../components/results/SearchResults';
import ProjectCardSkeleton from '../components/results/ProjectCardSkeleton';
import HelpBox from '../components/help/HelpBox';
import { searchHelpTexts } from '../components/help/HelpTexts';
import SearchHelp from '../components/help/SearchHelp';
import './SearchPage.css';
/**
 * Extracts unique keywords from a project.
 *
 * @param {Object} project - Project data.
 * @returns {string[]} Unique normalized keywords.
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
 * Extracts people and organisations from a project.
 */
function getActors(project) {
  return [...new Set(
    (project.entities ?? [])
      .flat()
      .filter((entity) =>
        entity?.entity_group === 'PER' ||
        entity?.entity_group === 'ORG'
      )
      .map((entity) => entity.word)
      .filter((word) => typeof word === 'string')
      .map((word) => word.trim().toLowerCase())
      .filter(Boolean)
  )];
}

/**
 * Extracts the project name from the folder structure.
 */
function getProjectName(project) {
  const folders = project.folder_elements;

  if (!Array.isArray(folders) || folders[0] !== 'Projekt') {
    return '';
  }

  return folders[1] ?? '';
}

/**
 * Extracts the document type from the file path.
 *
 * @param {Object} project - Project data.
 * @returns {string} Document file extension.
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
 * Connects text search, document search, filters,
 * project results and contextual help.
 *
 * @param {Object} props - Component properties.
 * @param {Array} props.results - Projects returned by the search.
 * @param {boolean} props.loading - Indicates if a search is loading.
 * @param {Function} props.onSearch - Starts a search.
 * @param {Function} props.onShowAll - Displays all available documents.
 * @param {Function} props.onSelectProject - Opens the selected project.
 * @param {boolean} [props.helpMode=false] - Indicates if contextual help is active.
 * @param {Function} props.onCloseHelp - Closes contextual help mode.
 */
export default function SearchPage({
  results = [],
  loading = false,
  onSearch,
  onShowAll,
  onSelectProject,
  helpMode = false,
  onCloseHelp
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [selectedActors, setSelectedActors] = useState([]);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [excludedProjects, setExcludedProjects] = useState([]);
  const [disabledFilters, setDisabledFilters] = useState([]);
  const [selectedDocumentTypes, setSelectedDocumentTypes] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Highlight selected elements above the contextual help overlay.
  const helpHighlight = helpMode
    ? 'relative z-50 rounded-lg shadow-[0_0_8pt_#fff]'
    : '';

  // Extract the submitted search phrase and individual search words.
  const searchWords = [
    submittedSearch.trim().toLowerCase(),
    ...submittedSearch.toLowerCase().split(/\s+/)
  ].filter(Boolean);

  // Count actors from the ten highest ranked results.
  const actorCounts = new Map();

  results.slice(0, 10).forEach((project) => {
    getActors(project).forEach((actor) => {
      actorCounts.set(
        actor,
        (actorCounts.get(actor) ?? 0) + 1
      );
    });
  });

  const actorOptions = [...actorCounts.entries()]
    .filter(([actor]) => !searchWords.includes(actor))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([actor]) => actor);

  // Count keywords from the ten highest ranked results.
  const keywordCounts = new Map();

  results.slice(0, 10).forEach((project) => {
    const seen = new Set();

    (project.keywords ?? []).forEach((item) => {
      if (typeof item.keyword !== 'string') return;

      const word = item.keyword.trim().toLowerCase();

      if (
        !word ||
        searchWords.includes(word) ||
        seen.has(word) ||
        actorCounts.has(word)
      ) {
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

  // Rank keywords by frequency and average YAKE score.
  const keywordOptions = [...keywordCounts.entries()]
    .sort((a, b) =>
      b[1].count - a[1].count ||
      a[1].score / a[1].count - b[1].score / b[1].count
    )
    .slice(0, 10)
    .map(([word]) => word);

  // Extract available project names.
  const projectOptions = [...new Set(
    results.map(getProjectName).filter(Boolean)
  )].sort((a, b) => a.localeCompare(b, 'sv'));

  // Extract available document types.
  const documentTypeOptions = [...new Set(
    results.map(getDocumentType).filter(Boolean)
  )].sort();

  // Match selected filters and remove excluded results.
  const filteredResults = results.filter((project) => {
    const keywords = getKeywords(project);
    const actors = getActors(project);
    const projectName = getProjectName(project);

    const matchesKeyword =
      selectedKeywords.length === 0 ||
      selectedKeywords.some((keyword) =>
        keywords.includes(keyword)
      );

    const matchesActor =
      selectedActors.length === 0 ||
      selectedActors.some((actor) =>
        actors.includes(actor)
      );

    const matchesProject =
      selectedProjects.length === 0 ||
      selectedProjects.includes(projectName);

    const matchesDocumentType =
      selectedDocumentTypes.length === 0 ||
      selectedDocumentTypes.includes(getDocumentType(project));

    const matchesExcludedFilter = disabledFilters.some((value) =>
      keywords.includes(value) || actors.includes(value)
    );

    return matchesKeyword &&
      matchesActor &&
      matchesProject &&
      matchesDocumentType &&
      !matchesExcludedFilter &&
      !excludedProjects.includes(projectName);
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
   * Selects or deselects an actor.
   */
  const handleActorChange = (actor) => {
    setSelectedActors((previous) =>
      previous.includes(actor)
        ? previous.filter((item) => item !== actor)
        : [...previous, actor]
    );
  };

  /**
   * Selects or deselects a project.
   */
  const handleProjectChange = (project) => {
    setSelectedProjects((previous) =>
      previous.includes(project)
        ? previous.filter((item) => item !== project)
        : [...previous, project]
    );
  };

  /**
   * Excludes or restores a project.
   */
  const handleProjectExclude = (project) => {
    setExcludedProjects((previous) =>
      previous.includes(project)
        ? previous.filter((item) => item !== project)
        : [...previous, project]
    );

    setSelectedProjects((previous) =>
      previous.filter((item) => item !== project)
    );
  };

  /**
   * Excludes or restores a filter.
   */
  const handleDisableFilter = (value, setSelected) => {
    setDisabledFilters((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );

    setSelected((previous) =>
      previous.filter((item) => item !== value)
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
   * Resets all selected filters.
   */
  const handleClearFilters = () => {
    setSelectedKeywords([]);
    setSelectedDocumentTypes([]);
  };

  /**
   * Sends the current search values to the parent component.
   */
  const handleSearch = (event) => {
    event?.preventDefault();

    if (loading) {
      return;
    }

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
   * Starts a document search when a file is selected.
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
  };

  /**
   * Resets all selected and excluded filters.
   */
  const handleClearFilters = () => {
    setSelectedKeywords([]);
    setSelectedActors([]);
    setSelectedProjects([]);
    setExcludedProjects([]);
    setDisabledFilters([]);
    setSelectedDocumentTypes([]);
  };

  /**
   * Removes the selected document.
   */
  const handleRemoveDocument = () => {
    setSelectedDocument(null);
  };

  /**
   * Clears the current search and filters
   * and displays all available documents.
   */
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
      {/* Contextual help overlay.
          Highlighted elements are positioned above the overlay.
          Clicking the overlay closes contextual help mode. */}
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
                value={searchTerm}
                onChange={setSearchTerm}
                loading={loading}
                helpMode={helpMode}
                helpHighlight={helpHighlight}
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
                  strokeLinejoin="round"
                  aria-hidden="true"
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

                {helpMode && (
                  <HelpBox
                    id="help-searchButton"
                    position="top"
                  >
                    {searchHelpTexts.searchButton}
                  </HelpBox>
                )}
              </div>
            </form>

            {/* Document search and display all documents. */}
            <div className="selected-doc-container">
              <div className="folder-choice-wrapper">
                <DocumentSearch
                  onFileChange={handleDocumentSearch}
                  helpMode={helpMode}
                  helpHighlight={helpHighlight}
                />
              </div>

              <button className="search-submit-btn" type="button" onClick={handleShowAllClick} disabled={loading}>
                Visa alla dokument
              </button>

              {selectedDocument && (
                <DisplaySelectedDocumentTitle
                  file={selectedDocument}
                  onRemove={handleRemoveDocument}
                  helpMode={helpMode}
                  helpHighlight={helpHighlight}
                />
              )}
            </div>

            {/* Display available filters after a completed search. */}
            {hasSearched && !loading && (
              <div className="filter-section">
                <FilterPanel
                  selectedKeywords={selectedKeywords}
                  selectedActors={selectedActors}
                  selectedProjects={selectedProjects}
                  excludedProjects={excludedProjects}
                  disabledFilters={disabledFilters}
                  selectedDocumentTypes={selectedDocumentTypes}
                  keywordOptions={keywordOptions}
                  actorOptions={actorOptions}
                  projectOptions={projectOptions}
                  documentTypeOptions={documentTypeOptions}
                  onKeywordChange={handleKeywordChange}
                  onActorChange={handleActorChange}
                  onProjectChange={handleProjectChange}
                  onProjectExclude={handleProjectExclude}
                  onKeywordDisable={(keyword) =>
                    handleDisableFilter(keyword, setSelectedKeywords)
                  }
                  onActorDisable={(actor) =>
                    handleDisableFilter(actor, setSelectedActors)
                  }
                  onDocumentTypeChange={handleDocumentTypeChange}
                  onClearFilters={handleClearFilters}
                  helpMode={helpMode}
                  helpHighlight={helpHighlight}
                />
              </div>
            )}

            {!loading && hasSearched && (
              <ResultCount count={filteredResults.length} />
            )}
            </section>
          </div>
        {/* Display general system information and search guidance. */}
        <SearchHelp />
        {/* Display loading placeholders or filtered search results. */}
        <section
          className="results-section"
          aria-label="Sökresultat"
        >
          {loading ? (
            <div role="status">
              {/* Announce the loading status to screen readers. */}
              <span className="sr-only">
                Söker efter projekt...
              </span>

              {/* Display skeleton cards while search results are loading. */}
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
              helpHighlight={helpHighlight}
            />
          ) : (
            <p
              role="status"
              className="mt-12 w-full px-2 font-bold text-center sm:px-6"
            >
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
