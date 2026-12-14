
import KeywordFilter from './KeywordFilter';
import DocumentTypeFilter from './DocumentTypeFilter';
import ActiveFilters from './ActiveFilters';
import './FilterPanel.css';
import HelpBox from '../help/HelpBox';
import { searchHelpTexts } from '../help/HelpTexts';

/**
 * Displays the available filters and selected values.
 */
export default function FilterPanel({
  selectedKeywords = [],      // Currently selected keywords.
  selectedDocumentTypes = [], // Currently selected document types.
  keywordOptions = [],        // Available keywords for filtering.
  documentTypeOptions = [],   // Available document types for filtering.
  onKeywordChange,            // Handles keyword selection and deselection.
  onDocumentTypeChange,       // Handles document type selection and deselection.
  onClearFilters,             // Resets all selected filters.
  helpMode = false,           // Controls the visibility of help boxes.
  helpHighlight = '',          // Applies highlight classes to selected elements.
  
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
  console.log('FilterPanel helpMode:', helpMode);
  return (
    
    <section
      className={`filter-panel ${helpMode ? 'overflow-visible!' : ''}`}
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
        <div className={`relative ${helpMode ? 'z-50' : ''}`}>
          <button
          className={`clear-button ${helpHighlight}`}
          type="button"
          onClick={onClearFilters}
          aria-describedby={helpMode ? 'help-reset' : undefined}>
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
         {helpMode && (
          <HelpBox id="help-reset" position="left">
            {searchHelpTexts.reset}
          </HelpBox>
            )}
        </div>
      </div>
      
      <div className={`filter-content ${helpHighlight} ${
        helpHighlight ? 'bg-white dark:bg-navy' : ''
        }`}>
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
        {/* Displays contextual help for the filtering options. */}
        {helpMode && (
            <HelpBox id="help-filter" position="bottom">
                {searchHelpTexts.filter}
            </HelpBox>
        )}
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
