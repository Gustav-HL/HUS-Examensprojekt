import { useState, useMemo, useRef } from 'react';

import TextSearch from '../components/search/TextSearch';
import DocumentSearch from '../components/search/DocumentSearch';
import DisplaySelectedDocumentTitle from '../components/search/DisplaySelectedDocumentTitle';

import FilterPanel from '../components/filters/FilterPanel';

import ResultCount from '../components/results/ResultCount';
import SearchResults from '../components/results/SearchResults';
import ProjectCardSkeleton from '../components/results/ProjectCardSkeleton';


import './SearchPage.css';
import SearchHelp from '../components/help/SearchHelp';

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
  const formRef = useRef(null);
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [selectedActors, setSelectedActors] = useState([]);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [excludedProjects, setExcludedProjects] = useState([]);
  const [disabledFilters, setDisabledFilters] = useState([]);
  const [selectedDocumentTypes, setSelectedDocumentTypes] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [selectedYearRange, setSelectedYearRange] = useState(null);
  const [includeUndated, setIncludeUndated] = useState(true);
  const yearOptions = useMemo(() => {
    return results.map((project) => project.creation_date).filter(Boolean);
  }, [results]);

  const hasUndated = useMemo(() => {
    return results.some((project) => {
      const year = parseInt(String(project.creation_date ?? '').slice(0, 4), 10);
      return Number.isNaN(year);
    });
  }, [results]);

  const searchWords = useMemo(() => {
    return [
      submittedSearch.trim().toLowerCase(),
      ...submittedSearch.toLowerCase().split(/\s+/)
    ].filter(Boolean);
  }, [submittedSearch]);

 // Count actors and keywords from all results.
  const { actorOptions, keywordOptions } = useMemo(() => {
    const actorCounts = new Map();

    results.forEach((project) => {
      getActors(project).forEach((actor) => {
        actorCounts.set(
          actor,
          (actorCounts.get(actor) ?? 0) + 1
        );
      });
    });

    const computedActors = [...actorCounts.entries()]
      .filter(([actor]) => !searchWords.includes(actor))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20)
      .map(([actor]) => actor);

    const keywordCounts = new Map();

    results.forEach((project) => {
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

    // Rank keywords by frequency and YAKE score.
    const computedKeywords = [...keywordCounts.entries()]
      .sort((a, b) =>
        b[1].count - a[1].count ||
        a[1].score / a[1].count - b[1].score / b[1].count
      )
      .slice(0, 20)
      .map(([word]) => word);

    return { actorOptions: computedActors, keywordOptions: computedKeywords };
  }, [results, searchWords]);

  // Extract available project names.
  const projectOptions = useMemo(() => {
    return [...new Set(
      results.map(getProjectName).filter(Boolean)
    )].sort((a, b) => a.localeCompare(b, 'sv'));
  }, [results]);

  // Extract available document types.
  const documentTypeOptions = useMemo(() => {
    return [...new Set(
      results.map(getDocumentType).filter(Boolean)
    )].sort();
  }, [results]);

  // Match selected filters and remove excluded results.
  const filteredResults = useMemo(() => {
    return results.filter((project) => {
      const keywords = getKeywords(project);
      const actors = getActors(project);
      const projectName = getProjectName(project);
      const parsedYear = parseInt(String(project.creation_date ?? '').slice(0, 4), 10);
      const hasDate = !Number.isNaN(parsedYear);
      const matchesYear = hasDate
        ? !selectedYearRange || (parsedYear >= selectedYearRange[0] && parsedYear <= selectedYearRange[1])
        : includeUndated;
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
        matchesYear &&
        !matchesExcludedFilter &&
        !excludedProjects.includes(projectName);
    });
  }, [
    results,
    selectedKeywords,
    selectedActors,
    selectedProjects,
    selectedDocumentTypes,
    selectedYearRange,
    includeUndated,
    disabledFilters,
    excludedProjects
  ]);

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
   * Sends the current search values to the parent component.
   */
const handleSearch = (event) => {
    event?.preventDefault();

    const formData = new FormData(event.currentTarget);
    const query = String(formData.get('query') ?? '').trim();

    if (!query) {
      alert('OBS! Ange sökord, mening.');
      return;
    }

    setSubmittedSearch(query);
    setSelectedDocument(null);
    setHasSearched(true);
    handleClearFilters();

    if (onSearch) {
      onSearch({ query });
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
    formRef.current?.reset();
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
    setSelectedYearRange(null);
    setIncludeUndated(true);
  };

  /**
   * Removes the selected document.
   */
  const handleRemoveDocument = () => {
    setSelectedDocument(null);
  };

  const handleShowAllClick = () => {
    formRef.current?.reset();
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
            <form ref={formRef} className="search-form" onSubmit={handleSearch}>
              <div className="search-bar">
                <TextSearch defaultValue={submittedSearch} />
              </div>

              <div className="selected-doc-container">
                <div className="search-actions-left">
                  <button
                    className="btn btn-secondary"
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
                      loading={loading}
                    />
                  )}
                  <div title="Välj ett dokument för att hitta dokument med liknande innehåll." className="folder-choice-wrapper">
                    <DocumentSearch onFileChange={handleDocumentSearch} />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    title="Sök efter matchande dokument"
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
                  yearOptions={yearOptions}
                  hasUndated={hasUndated}
                  selectedYearRange={selectedYearRange}
                  onYearRangeChange={setSelectedYearRange}
                  includeUndated={includeUndated}
                  onIncludeUndatedChange={setIncludeUndated}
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
          <SearchHelp />
          {(hasSearched || loading) && (
            <ResultCount
              count={filteredResults.length}
              loading={loading}
            />
          )}

          {loading ? (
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
            />
          ) : null}
        </section>

      </div>
    </main >
  );
}
