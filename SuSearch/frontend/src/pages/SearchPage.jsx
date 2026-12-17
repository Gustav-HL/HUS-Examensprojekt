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
 * Extracts unique normalized keywords from a project.
 *
 * @param {Object} project - Project data.
 * @returns {string[]} Unique normalized keywords.
 */
function getKeywords(project) {
  return [
    ...new Set(
      (project.keywords ?? [])
        .map((item) => item?.keyword)
        .filter((keyword) => typeof keyword === 'string')
        .map((keyword) => keyword.trim().toLowerCase())
        .filter(Boolean)
    ),
  ];
}

/**
 * Extracts people and organisations from a project.
 *
 * @param {Object} project - Project data.
 * @returns {string[]} Unique normalized names.
 */
function getActors(project) {
  return [
    ...new Set(
      (project.entities ?? [])
        .flat()
        .filter(
          (entity) =>
            entity?.entity_group === 'PER' ||
            entity?.entity_group === 'ORG'
        )
        .map((entity) => entity.word)
        .filter((word) => typeof word === 'string')
        .map((word) => word.trim().toLowerCase())
        .filter(Boolean)
    ),
  ];
}

/**
 * Extracts the project name from the folder structure.
 *
 * @param {Object} project - Project data.
 * @returns {string} Project name.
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
 *
 * @param {Object} props - Component properties.
 * @param {Array} [props.results=[]] - Projects returned by the search.
 * @param {boolean} [props.loading=false] - Indicates if a search is loading.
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
  onCloseHelp,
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

  const helpHighlight = helpMode
    ? 'relative z-50 rounded-lg shadow-[0_0_8pt_#fff]'
    : '';

  const searchWords = [
    submittedSearch.trim().toLowerCase(),
    ...submittedSearch.toLowerCase().split(/\s+/),
  ].filter(Boolean);

  // Count actors in the ten highest-ranked results.
  const actorCounts = new Map();

  results.slice(0, 10).forEach((project) => {
    getActors(project).forEach((actor) => {
      actorCounts.set(actor, (actorCounts.get(actor) ?? 0) + 1);
    });
  });

  const actorOptions = [...actorCounts.entries()]
    .filter(([actor]) => !searchWords.includes(actor))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([actor]) => actor);

  // Count keywords in the ten highest-ranked results.
  const keywordCounts = new Map();

  results.slice(0, 10).forEach((project) => {
    const seen = new Set();

    (project.keywords ?? []).forEach((item) => {
      if (typeof item?.keyword !== 'string') {
        return;
      }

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
        score: 0,
      };

      current.count += 1;
      current.score += Number.isFinite(item.score) ? item.score : 1;

      keywordCounts.set(word, current);
    });
  });

  const keywordOptions = [...keywordCounts.entries()]
    .sort(
      (a, b) =>
        b[1].count - a[1].count ||
        a[1].score / a[1].count - b[1].score / b[1].count
    )
    .slice(0, 10)
    .map(([word]) => word);

  const projectOptions = [
    ...new Set(results.map(getProjectName).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b, 'sv'));

  const documentTypeOptions = [
    ...new Set(results.map(getDocumentType).filter(Boolean)),
  ].sort();

  const filteredResults = results.filter((project) => {
    const keywords = getKeywords(project);
    const actors = getActors(project);
    const projectName = getProjectName(project);
    const documentType = getDocumentType(project);

    const matchesKeyword =
      selectedKeywords.length === 0 ||
      selectedKeywords.some((keyword) => keywords.includes(keyword));

    const matchesActor =
      selectedActors.length === 0 ||
      selectedActors.some((actor) => actors.includes(actor));

    const matchesProject =
      selectedProjects.length === 0 ||
      selectedProjects.includes(projectName);

    const matchesDocumentType =
      selectedDocumentTypes.length === 0 ||
      selectedDocumentTypes.includes(documentType);

    const matchesExcludedFilter = disabledFilters.some(
      (value) => keywords.includes(value) || actors.includes(value)
    );

    return (
      matchesKeyword &&
      matchesActor &&
      matchesProject &&
      matchesDocumentType &&
      !matchesExcludedFilter &&
      !excludedProjects.includes(projectName)
    );
  });

  const handleKeywordChange = (keyword) => {
    setSelectedKeywords((previous) =>
      previous.includes(keyword)
        ? previous.filter((item) => item !== keyword)
        : [...previous, keyword]
    );
  };

  const handleActorChange = (actor) => {
    setSelectedActors((previous) =>
      previous.includes(actor)
        ? previous.filter((item) => item !== actor)
        : [...previous, actor]
    );
  };

  const handleProjectChange = (project) => {
    setSelectedProjects((previous) =>
      previous.includes(project)
        ? previous.filter((item) => item !== project)
        : [...previous, project]
    );
  };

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

  const handleDocumentTypeChange = (documentType) => {
    setSelectedDocumentTypes((previous) =>
      previous.includes(documentType)
        ? previous.filter((item) => item !== documentType)
        : [...previous, documentType]
    );
  };

  const handleClearFilters = () => {
    setSelectedKeywords([]);
    setSelectedActors([]);
    setSelectedProjects([]);
    setExcludedProjects([]);
    setDisabledFilters([]);
    setSelectedDocumentTypes([]);
  };

  const handleSearch = (event) => {
    event?.preventDefault();

    if (loading) {
      return;
    }

    const query = searchTerm.trim();

    if (!query) {
      alert('OBS! Ange sökord eller en mening.');
      return;
    }

    setSubmittedSearch(query);
    setSelectedDocument(null);
    setHasSearched(true);
    handleClearFilters();

    onSearch?.({ query });
  };

  const handleDocumentSearch = (file) => {
    if (!file || loading) {
      return;
    }

    setSelectedDocument(file);
    setSearchTerm('');
    setSubmittedSearch('');
    setHasSearched(true);
    handleClearFilters();

    onSearch?.({ document: file });
  };

  const handleRemoveDocument = () => {
    setSelectedDocument(null);
  };

  const handleShowAllClick = () => {
    setSearchTerm('');
    setSubmittedSearch('');
    setSelectedDocument(null);
    setHasSearched(true);
    handleClearFilters();

    onShowAll?.();
  };

  return (
    <main className="search-page">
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
              SuSearch
            </h1>

            <p className="search-subtitle">
              Hitta information, metoder och material från tidigare arbete.


            </p>
          </header>

          <section
            className="search-section"
            aria-labelledby="search-heading"
          >
            <form className="search-form" onSubmit={handleSearch}>
              <div className="search-bar">
                <TextSearch
                  value={searchTerm}
                  onChange={setSearchTerm}
                />
              </div>

              <div className="selected-doc-container">
                <div className="search-actions-left">
                  <button
                    className="search-submit-btn"
                    type="button"
                    onClick={handleShowAllClick}
                    disabled={loading}
                    title="Visa alla dokument skannade utan någon sökning eller matchning."
                  >
                    Visa alla dokument
                  </button>
                </div>
          
                <div className="search-actions-right">
        {selectedDocument && (
                    <DisplaySelectedDocumentTitle
                      file={selectedDocument}
                      onRemove={handleRemoveDocument}
                    />
                  )}
                  <div title="Gör matchningar med ett fullständigt dokument." className="folder-choice-wrapper">
                    <DocumentSearch onFileChange={handleDocumentSearch} />
                  </div>

                  <button
                    type="submit"
                    className="search-submit-btn search-submit-btn--primary"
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
                      <circle cx="11" cy="11" r="7" />
                      <path d="m16 16 4 4" />
                    </svg>

                    {loading ? (
                      <span role="status" className="inline-flex items-baseline gap-1">
                        <span>Söker</span>
                        <span className="inline-flex items-end space-x-0.5 pb-[1px]" aria-hidden="true">
                          <span className="h-1 w-1 animate-bounce rounded-full bg-current [animation-delay:-0.3s]"></span>
                          <span className="h-1 w-1 animate-bounce rounded-full bg-current [animation-delay:-0.15s]"></span>
                          <span className="h-1 w-1 animate-bounce rounded-full bg-current"></span>
                        </span>
                      </span>
                    ) : (
                      <span>Sök</span>
                    )}
                  </button>

                </div>
              </div>
            </form>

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

            
          </section>
        </div>

                {/* Search results and status */}
        <section
          className="results-section"
          aria-label="Sökresultat"
        >
          {(hasSearched || loading) && (
            <ResultCount
              count={filteredResults.length}
              loading={loading}
            />
          )}

        <section className="results-section" aria-label="Sökresultat">
          {loading ? (
            <div role="status">
              <span className="sr-only">Söker efter projekt...</span>

              <div className="search-results" aria-hidden="true">
                <div className="project-list">
                  {[0, 1, 2].map((index) => (
                    <ProjectCardSkeleton key={index} />
                  ))}
                </div>
            <div className="search-results" aria-hidden="true">
              <div className="project-list">
                {[0, 1, 2].map((index) => (
                  <ProjectCardSkeleton key={index} />
                ))}
              </div>
            </div>
          ) : filteredResults.length > 0 ? (
            <SearchResults
              results={filteredResults}
              searchWords={searchWords}
              onSelectProject={onSelectProject}
              helpHighlight={helpHighlight}
            />
          ) : null}
        </section>
      </div>
    </main >
  );
}