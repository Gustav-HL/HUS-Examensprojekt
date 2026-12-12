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
  if (results.length === 0) {
    return <p>Inga dokument hittades.</p>;
  }

  return (
    <div className="search-results">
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
    </div>
  );
}