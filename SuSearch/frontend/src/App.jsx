import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import FolderSelector from './components/settings/FolderSelector';
import FolderSetupModal from './components/settings/FolderSetupModal';
import SearchPage from './pages/SearchPage';
import ProjectPage from './pages/ProjectPage';
import Header from './components/layout/Header';
import ThemeToggle, { ContrastToggle } from './components/layout/ThemeToggle';
import './App.css';
import FolderToggle from './components/layout/FolderToggle';
import { use } from 'react';


function loadExcluded() {
  try {
    return JSON.parse(localStorage.getItem('excludedFolders') || '[]');
  } catch {
    return [];
  }
}

/*
 * Main application component.
 * Handles page navigation, search results,
 * folder selection and backend testing.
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

  const [isHighContrast, setHighContrast] = useState(() => {
    return localStorage.getItem('contrast') === 'high';
  });

  useEffect(() => {
    document.documentElement.dataset.contrast = isHighContrast ? 'high' : 'normal';
    localStorage.setItem('contrast', isHighContrast ? 'high' : 'normal');
  }, [isHighContrast])

  const handleToggleContrast = () => {
    setHighContrast((prev) => !prev);
  };

  const [selectedFolder, setSelectedFolder] = useState(() => {
    return window.localStorage.getItem('selectedFolder') || '';
  });

  const [pendingFolder, setPendingFolder] = useState('');   // vald men inte skannad än
  const [availableFolders, setAvailableFolders] = useState([]);
  const [excludedFolders, setExcludedFolders] = useState(loadExcluded);

  const activeFolder = pendingFolder || selectedFolder;

  // Allow frontend preview during development.
  const isPreviewMode = import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get('preview') === 'true';

  const [showFolderModal, setShowFolderModal] = useState(!selectedFolder && !isPreviewMode);
  const [isScanning, setIsScanning] = useState(false);
  const [folderError, setFolderError] = useState('');
  const [hasUpdates, setUpdates] = useState(false);

  const [selectedProject, setSelectedProject] = useState(null);
  const [results, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  /* 
   * Stores the scroll position of the search page. 
   * useRef is a React hook that stores a value between renders, 
   * without causing a new render when the value changes.
   * Start-value is 0, which represents the top of the page.
   */
  const scrollPosition = useRef(0);

  const [scanStatus, setScanStatus] = useState('');
  /*
   * Opens the selected project.
   */
  const handleSelectProject = (project) => {

    /* Saves the current scroll position when leaving the search page, 
     * to open a project.
     */
    if (selectedProject === null) {
      scrollPosition.current = window.scrollY;
      console.log("Current scroll position:", scrollPosition.current);
    }

    setSelectedProject(project);
  };

  /*
   * Returns to the search results.
   */
  const handleBack = () => {
    setSelectedProject(null);
  };

  /* 
   * Restores the saved scroll position when the user returns to the search page.
   * Scrolls to the top of the page when the user opens a project.
   * useLayoutEffect is a hook used to restore the saved scroll position 
   * before updated page is displayed to the user.
   */
  useLayoutEffect(() => {
    if (selectedProject === null) {
      window.scrollTo(0, scrollPosition.current);
    } else {
      window.scrollTo(0, 0);
    }
  }, [selectedProject]
  );

  // function loadExcluded() {
  //   try {
  //     return JSON.parse(localStorage.getItem('excludedFolders') || '[]');
  //   } catch {
  //     return [];
  //   }
  // }

  /**
   * Opens the folder selector through pywebview.
   */
  async function handlePickFolder() {
    setFolderError('');
    const api = window.pywebview?.api;
    if (!api?.select_folder) {
      setFolderError('Det gick inte att öppna mappväljaren.');
      return;
    }

    try {
      const folder = await api.select_folder();
      if (!folder) return;
      setPendingFolder(folder);
      setExcludedFolders([]);   // ny mapp: börja med allt förkryssat
    } catch (error) {
      console.error('Failed to pick folder', error);
      setFolderError('Det gick inte att öppna mappväljaren.');
    }
  }

  async function handleScan(folderPath = activeFolder, excluded = excludedFolders) {
    setFolderError('');
    setScanStatus('');

    if (!folderPath) return;
    if (!window.pywebview?.api?.handle_documents) {
      console.warn('Scanning requires pywebview');
      setFolderError('Det gick inte att starta skanningen.');
      return;
    }

    setShowFolderModal(true);
    setIsScanning(true);

    try {
      const folder = await window.pywebview.api.handle_documents(folderPath, excluded);

      if (folder) {
        setSelectedFolder(folder);
        localStorage.setItem('selectedFolder', folder);
        localStorage.setItem('excludedFolders', JSON.stringify(excluded));
        setPendingFolder('');
        setUpdates(false);
        setSearchResults([]);
        setSelectedProject(null);
      }
    } catch (error) {
      console.error('Failed to scan folder', error);
      setFolderError('Det gick inte att skanna dokumenten. Försök igen.');
    } finally {
      setIsScanning(false);
    }
  }

  function handleToggleFolder(name) {
    setExcludedFolders((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  }

  function handleToggleAllFolders() {
    setExcludedFolders((prev) => (prev.length === 0 ? [...availableFolders] : []));
  }

  useEffect(() => {
    if (!activeFolder || !showFolderModal) return;
    const api = window.pywebview?.api;
    if (!api?.list_folders) return;

    let ignore = false;
    api.list_folders(activeFolder)
      .then((names) => { if (!ignore) setAvailableFolders(names || []); })
      .catch((err) => console.error('Failed to list folders', err));

    return () => { ignore = true; };
  }, [activeFolder, showFolderModal]);

  /**
   * Removes the selected folder from local storage.
   */
  function handleRemoveFolder() {
    setSelectedFolder('');
    localStorage.removeItem('excludedFolders');
    setExcludedFolders([]);
    setPendingFolder('');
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
        const result = await window.pywebview.api.check_for_updates(selectedFolder, loadExcluded());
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

  function mapResultsToProjects(results) {
    return Array.isArray(results)
      ? results.map((item) => ({
        ...item,
        id: item.id ?? item.doc_id,
        description: item.description ?? item.preview_text ?? '',
      }))
      : [];
  }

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
        results = await window.pywebview.api.search_text(searchData.query);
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
  async function handleShowAll() {
    setIsLoading(true);

    try {
      const results = await window.pywebview.api.show_all_documents();
      setSearchResults(mapResultsToProjects(results));
    } catch (error) {
      console.error('Failed to fetch all documents', error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  const handleResetDatabase = async () => {
    if (isScanning) return;

    const api = window.pywebview?.api;
    if (!api?.reset_database) return;

    const response = await api.reset_database();

    if (response?.status === "success") {
      setSelectedFolder('');
      localStorage.removeItem('selectedFolder');
      setSearchResults([]);
      setSelectedProject(null);
      setShowFolderModal(true);
    } else if (response?.status === "error") {
      setFolderError(response.message || 'Kunde inte återställa databasen.');
    }
  };
  return (
    <div id="wrapper">

      {(showFolderModal || (!selectedFolder && !isPreviewMode)) && (
        <FolderSetupModal
          selectedFolder={selectedFolder}
          activeFolder={activeFolder}
          folders={availableFolders}
          excludedFolders={excludedFolders}
          onSelectFolder={handlePickFolder}
          onToggleFolder={handleToggleFolder}
          onToggleAllFolders={handleToggleAllFolders}
          onScan={() => handleScan()}
          onScanSavedFolder={() => handleScan(selectedFolder, loadExcluded())}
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

      <div className="contents" inert={showFolderModal || (!selectedFolder && !isPreviewMode)}>
        {/* Shared header for SearchPage and ProjectPage. */}
        <Header
          variant={selectedProject ? 'project' : 'search'}
          projectTitle={selectedProject?.title}
          onNavigate={handleBack}
          themeToggle={
            <>
              <ThemeToggle
                theme={theme}
                onToggleTheme={handleToggleTheme}
              />
              <ContrastToggle
                isHighContrast={isHighContrast}
                onToggleContrast={handleToggleContrast}
              />
              <FolderToggle
                onToggleFolder={() => setShowFolderModal(true)}
              />
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded !bg-red-600 px-3 py-1.5 text-sm font-medium !text-white hover:!bg-red-700 disabled:opacity-50"
                onClick={handleResetDatabase}
                disabled={isScanning}
              >
                <img
                  src="/images/trash.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 object-contain brightness-0 invert"
                />
                <span>Radera Data</span>
              </button>
            </>
          }
        />

        {/* Preserve search state when navigating between pages. */}
        <div hidden={selectedProject !== null}>

          {/* SearchPage receives the search results and loading status.
          When the user searches or selects a project,
          it calls the corresponding function in App. */}
          <SearchPage
            results={results}
            loading={isLoading}
            onSearch={handleSearch}
            onShowAll={handleShowAll}
            onSelectProject={handleSelectProject}
          />

        </div>

        {/* Display the selected project. */}
        {selectedProject && (
          <ProjectPage
            project={selectedProject}
            onBack={handleBack}
          />
        )}

      </div>
    </div>
  );
}