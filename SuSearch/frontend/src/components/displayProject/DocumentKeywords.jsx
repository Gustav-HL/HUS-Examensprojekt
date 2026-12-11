/**
 * Displays related projects as clickable tags.
 * Allows users to open a related project.
 *
 * @param {Object} props - Component properties.
 * @param {Array} props.projects - List of related projects.
 * @param {Function} props.onSelectProject - Opens a related project.
 */
export default function RelatedProjects({
  projects = [],
  onSelectProject
}) {
  const relatedProjects = Array.isArray(projects)
    ? projects.filter((project) => project && typeof project === 'object')
    : [];

  return (
    <section
      className="related-projects"
      aria-labelledby="related-projects-title"
    >
      <h2 id="related-projects-title">
        Relaterade projekt
      </h2>

      {relatedProjects.length === 0 ? (
        <p>Inga relaterade projekt hittades.</p>
      ) : (
        <div className="related-project-list">
          {relatedProjects.map((project, index) => (
            <button
              className="related-project-tag"
              key={project.id ?? index}
              type="button"
              onClick={() => onSelectProject?.(project)}
              disabled={!onSelectProject}
            >
              {project.title || 'Namnlöst projekt'}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}