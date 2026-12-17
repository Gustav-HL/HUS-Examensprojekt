import ProjectCard from './ProjectCard';
import './SearchResults.css';

/**
 * Displays a list of projects returned by a search.
 *
 * @param {Object} props - Component properties.
 * @param {Array} props.results - List of matching projects.
 * @param {string[]} [props.searchWords=[]] - Words excluded from displayed tags.
 * @param {Function} props.onSelectProject - Opens a selected project.
 * @param {string} [props.helpHighlight=''] - Contextual help highlight classes.
 */
export default function SearchResults({
  results = [],
  searchWords = [],
  onSelectProject,
  helpHighlight = ''
}) {
  if (results.length === 0) {
    return <p>Inga dokument hittades.</p>;
  }

  return (
    <div className="search-results">
      <div className="project-list">
        {results.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            searchWords={searchWords}
            onSelectProject={onSelectProject}
            helpHighlight={index === 0 ? helpHighlight : ''}
          />
        ))}
      </div>
    </div>
  );
}