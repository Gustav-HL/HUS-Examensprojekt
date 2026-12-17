import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import FolderSetupModal from './components/settings/FolderSetupModal';
import SearchPage from './pages/SearchPage';
import ProjectPage from './pages/ProjectPage';
import Header from './components/layout/Header';
import ThemeToggle, { ContrastToggle } from './components/layout/ThemeToggle';
import HelpToggle from './components/layout/HelpToggle';
import FolderToggle from './components/layout/FolderToggle';

import './App.css';

/*
 * Main application component.
 *
 * Handles page navigation, search results, folder selection,
 * database management, accessibility settings and contextual help.
 */
export default function App() {
  // Store and restore the selected theme.
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  });

  // Apply the theme and save the selection.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Switch between light and dark themes.
  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Store and restore the selected contrast mode.
  const [isHighContrast, setHighContrast] = useState(() => {
    return localStorage.getItem('contrast') === 'high';
  });

  // Apply the contrast mode and save the selection.
  useEffect(() => {
    document.documentElement.dataset.contrast =
      isHighContrast ? 'high' : 'normal';

    localStorage.setItem(
      'contrast',
      isHighContrast ? 'high' : 'normal'
    );
  }, [isHighContrast]);

  // Switch between normal and high contrast modes.
  const handleToggleContrast = () => {
    setHighContrast((prev) => !prev);
  };

  // Restore the previously selected document folder.
  const [selectedFolder, setSelectedFolder] = useState(() => {
    return window.localStorage.getItem('selectedFolder') || '';
  });

  // Allow frontend preview during development.
  const isPreviewMode =
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get('preview') === 'true';

  // Folder selection and scanning state.
  const [showFolderModal, setShowFolderModal] = useState(
    !selectedFolder && !isPreviewMode
  );
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('');
  const [folderError, setFolderError] = useState('');
  const [hasUpdates, setUpdates] = useState(false);

  // Search results and page navigation state.
  const [selectedProject, setSelectedProject] = useState(null);
  const [results, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Controls contextual overlay help mode.
  const [helpMode, setHelpMode] = useState(false);

  // Stores the search page's scroll position between renders.
  const scrollPosition = useRef(0);

  /**
   * Activates or deactivates contextual help mode.
   */
  const handleToggleHelp = () => {
    setHelpMode((prev) => !prev);
  };

  /**
   * Closes contextual help mode.
   */
  const handleCloseHelp = () => {
    setHelpMode(false);
  };

  /**
   * Opens the selected project and closes contextual help.
   *
   * @param {Object} project - Selected project data.
   */
  const handleSelectProject = (project) => {

    /* Saves the current scroll position when leaving the search page, 
     * to open a project.
     */
    if (selectedProject === null) {
      scrollPosition.current = window.scrollY;
    }

    setHelpMode(false);
    setSelectedProject(project);
  };

  /**
   * Returns to the search results and closes contextual help.
   */
  const handleBack = () => {
    setHelpMode(false);
    setSelectedProject(null);
  };

  // Restore the search page's scroll position when returning to it.
  useLayoutEffect(() => {
    if (selectedProject === null) {
      window.scrollTo(0, scrollPosition.current);
    } else {
      window.scrollTo(0, 0);
    }
  }, [selectedProject]
  );

  /**
   * Opens the folder selector through pywebview
   * and scans the selected folder.
   */
  async function handleSelectFolder(folderPath = null) {
    setFolderError('');
    setScanStatus('');

    if (!window.pywebview?.api?.handle_documents) {
      console.warn('Folder selection requires pywebview');
      setFolderError('Det gick inte att öppna mappväljaren.');
      return;
    }

    setShowFolderModal(true);
    setIsScanning(true);

    try {
      const folder = folderPath
        ? await window.pywebview.api.handle_documents(folderPath)
        : await window.pywebview.api.handle_documents();

      if (folder) {
        setSelectedFolder(folder);
        localStorage.setItem('selectedFolder', folder);
        setUpdates(false);
        setSearchResults([]);
        setSelectedProject(null);
      }
    } catch (error) {
      console.error('Failed to select folder', error);
      setFolderError(
        'Det gick inte att skanna dokumenten. Försök igen.'
      );
    } finally {
      setIsScanning(false);
    }
  }

  /**
   * Removes the selected folder from local storage
   * and clears the current search results.
   */
  function handleRemoveFolder() {
    setSelectedFolder('');
    localStorage.removeItem('selectedFolder');
    setSearchResults([]);
    setSelectedProject(null);
    setShowFolderModal(true);
  }

  async function handleCancel() {
    await window.pywebview?.api?.cancel?.();
  }

  /*
   * Sends a document or text query to the backend.
   * Stores the returned search results in state.
   */
  useEffect(() => {
    window.onScanProgress = (msg) => {
      setScanStatus(msg);
      setIsScanning(true);
      setShowFolderModal(true);
    };

    window.onScanDone = () => {
      setIsScanning(false);
    };

    async function startCheck() {
      if (!selectedFolder || isPreviewMode) return;
      if (!window.pywebview?.api?.check_for_updates) return;

      try {
        const result = await window.pywebview.api.check_for_updates(selectedFolder);
        if (result?.has_updates) {
          setUpdates(true);
          setShowFolderModal(true);
        }
      } catch (err) {
        console.error('Failed to check for updates:', err);
      }
    }

    window.onBackendReady = startCheck;
    if (window.pywebview?.api) {
      startCheck();
    }

    return () => {
      delete window.onScanProgress;
      delete window.onScanDone;
      delete window.onBackendReady;
    };
  }, [selectedFolder, isPreviewMode]);

  /**
   * Normalizes backend search results for frontend components.
   *
   * @param {Array} results - Search results returned by the backend.
   * @returns {Array} Normalized project objects.
   */
  function mapResultsToProjects(results) {
    return Array.isArray(results)
      ? results.map((item) => ({
          ...item,
          id: item.id ?? item.doc_id,
          description: item.description ?? item.preview_text ?? '',
        }))
      : [];
  }

  /**
   * Sends a document or text query to the backend
   * and stores the returned search results.
   *
   * @param {Object} searchData - Search query or uploaded document.
   */
  async function handleSearch(searchData) {
    console.log('Sökning: ', searchData);
    setIsLoading(true);

    try {
      let results = null;

      if (searchData.document) {
        const base64data = await new Promise((resolve, reject) => {
          const reader = new FileReader();

          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(searchData.document);
        });

        results = await window.pywebview.api.search_by_document({
          name: searchData.document.name,
          data: base64data,
        });
      } else if (searchData.query) {
        results = await window.pywebview.api.search_text(
          searchData.query
        );
      }

      setSearchResults(mapResultsToProjects(results));
      console.log('results: ', results);
    } catch (error) {
      console.error('Search failed', error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  /**
   * Retrieves all available documents from the backend
   * without requiring a search query.
   */
  async function handleShowAll() {
    setIsLoading(true);

    try {
      const results =
        await window.pywebview.api.show_all_documents();

      setSearchResults(mapResultsToProjects(results));
    } catch (error) {
      console.error('Failed to fetch all documents', error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  /**
   * Resets the database and clears the selected folder
   * and current search results.
   */
  const handleResetDatabase = async () => {
    if (isScanning) return;

    const api = window.pywebview?.api;

    if (!api?.reset_database) return;

    const response = await api.reset_database();

    if (response?.status === 'success') {
      setSelectedFolder('');
      localStorage.removeItem('selectedFolder');
      setSearchResults([]);
      setSelectedProject(null);
      setShowFolderModal(true);
    } else if (response?.status === 'error') {
      setFolderError(
        response.message || 'Kunde inte återställa databasen.'
      );
    }
  };

  return (
    <div id="wrapper">
      {/* Display the folder setup modal when required. */}
      {(showFolderModal || (!selectedFolder && !isPreviewMode)) && (
        <FolderSetupModal
          selectedFolder={selectedFolder}
          // changed to arrow functions to not trigger imidiatly at render
          onSelectFolder={() => handleSelectFolder()}
          onScanSavedFolder={() => handleSelectFolder(selectedFolder)}
          onRemoveFolder={handleRemoveFolder}
          onResetDatabase={handleResetDatabase}
          onClose={() => {
            if ((selectedFolder || isPreviewMode) && !isScanning) {
              setFolderError('');
              setScanStatus('');
              setUpdates(false);
              setShowFolderModal(false);
            }
          }}
          isScanning={isScanning}
          scanStatus={scanStatus}
          folderError={folderError}
          hasUpdates={hasUpdates}
          isPreviewMode={isPreviewMode}
          isHighContrast={isHighContrast}
          onToggleContrast={handleToggleContrast}
          onCancel={handleCancel}
        />
      )}

      {/* Prevent interaction with the application while the modal is open. */}
      <div
        className="contents"
        inert={showFolderModal || (!selectedFolder && !isPreviewMode)}
      >
        {/* Shared header for SearchPage and ProjectPage. */}
        <Header
          variant={selectedProject ? 'project' : 'search'}
          projectTitle={selectedProject?.title}
          onNavigate={handleBack}
          helpMode={helpMode}
          themeToggle={
            <>
              <ThemeToggle
                theme={theme}
                onToggleTheme={handleToggleTheme}
                helpMode={helpMode}
              />
<HelpToggle
    helpMode={helpMode}
    onToggleHelp={handleToggleHelp}
/>
              <ContrastToggle
                isHighContrast={isHighContrast}
                onToggleContrast={handleToggleContrast}
                helpMode={helpMode}
              />

              <FolderToggle
                onToggleFolder={() => setShowFolderModal(true)}
              />

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded
                  !bg-red-600 px-3 py-1.5 text-sm font-medium
                  !text-white hover:!bg-red-700 disabled:opacity-50"
                onClick={handleResetDatabase}
                disabled={isScanning}
              >
                <img
                  src="/images/trash.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 object-contain
                    brightness-0 invert"
                />
                <span>Radera Data</span>
              </button>

                         </>
          }
          
        
        />

        {/* Preserve search state when navigating between pages. */}
        <div hidden={selectedProject !== null}>
          <SearchPage
            results={results}
            loading={isLoading}
            onSearch={handleSearch}
            onShowAll={handleShowAll}
            onSelectProject={handleSelectProject}
            helpMode={helpMode}
            onCloseHelp={handleCloseHelp}
          />
        </div>

        {/* Display the selected document overview. */}
        {selectedProject && (
          <ProjectPage
            project={selectedProject}
            onBack={handleBack}
            onSelectProject={handleSelectProject}
            helpMode={helpMode}
            onCloseHelp={handleCloseHelp}
          />
        )}
      </div>
    </div>
  );
}