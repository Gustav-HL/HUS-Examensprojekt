import { useState } from 'react';
import ProjectCard from './ProjectCard';
import './SearchResults.css';

/**
 * Displays a list of projects returned by a search.
 *
 * @param {Object} props - Component properties.
 * @param {Array} props.results - List of matching projects.
 * @param {Function} props.onSelectProject - Opens a selected project.
 */
export default function SearchResults({
  results = [],
  searchWords = [],
  onSelectProject
}) {
  const [viewMode, setViewMode] = useState('cards');

  if (results.length === 0) {
    return <p>Inga dokument hittades.</p>;
  }

  return (
    <div className="search-results">
      <div className="results-toolbar">
        <div className="results-view-toggle" role="group" aria-label="Visningsläge">
          <button
            type="button"
            className="results-view-button"
            aria-pressed={viewMode === 'cards'}
            onClick={() => setViewMode('cards')}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="8" height="8" rx="1" />
              <rect x="13" y="3" width="8" height="8" rx="1" />
              <rect x="3" y="13" width="8" height="8" rx="1" />
              <rect x="13" y="13" width="8" height="8" rx="1" />
            </svg>
            Rutnätsvy
          </button>
          <button
            type="button"
            className="results-view-button"
            aria-pressed={viewMode === 'list'}
            onClick={() => setViewMode('list')}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8 6h13M8 12h13M8 18h13" />
              <circle cx="4" cy="6" r="1" />
              <circle cx="4" cy="12" r="1" />
              <circle cx="4" cy="18" r="1" />
            </svg>
            Listvy
          </button>
        </div>
      </div>

      {viewMode === 'cards' ? (
        <div className="project-list">
          {results.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              searchWords={searchWords}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      ) : (
        <div className="project-list-rows">
          {results.map((project) => {
            const date = project.creation_date
              ? new Date(project.creation_date)
              : null;
            const formattedDate = date && !Number.isNaN(date.getTime())
              ? date.toLocaleDateString('sv-SE')
              : '';

            return (
              <button
                key={project.id}
                type="button"
                className="project-list-row"
                onClick={() => onSelectProject?.(project)}
              >
                <span className="project-list-row-main">
                  <span className="project-list-row-title">
                    {project.title || 'Namnlöst dokument'}
                  </span>
                  <span className="project-list-row-description">
                    {project.preview_text || 'Ingen beskrivning tillgänglig.'}
                  </span>
                </span>
                <span className="project-list-row-meta">
                  {project.author && <span>{project.author}</span>}
                  {formattedDate && <span>{formattedDate}</span>}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}