import RelatedProjects from '../components/displayProject/RelatedProjects';
import ProjectFactCards from '../components/displayProject/ProjectFactCards';
import './ProjectPage.css';
/**
 * Displays information about the selected project
 * and its related projects.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Selected project.
 * @param {Function} props.onBack - Returns to search results.
 * @param {Function} props.onSelectProject - Opens a related project.
 * @param {boolean} [props.helpMode=false] - Indicates if contextual help is active.
 * @param {Function} props.onCloseHelp - Closes contextual help mode.
 */
export default function ProjectPage({
    project,
    onBack,
    onSelectProject,
    helpMode = false,
    onCloseHelp
}) {
    // Raises selected elements above the overlay and applies a white glow.
    const helpHighlight = helpMode
        ? 'relative z-50 rounded-lg shadow-[0_0_8pt_#fff]'
        : '';
    // Highlights individual headings and labels.
    const helpTextHighlight = helpMode
        ? `${helpHighlight} w-fit bg-background! dark:bg-navy!`
        : '';
    if (!project) {
        return (
            <main className="project-page">
                <p>Inget projekt har valts.</p>
            </main>
        );
    }
    // Get related projects from project data.
    const relatedProjects =
        project.related_projects ?? project.relatedProjects ?? [];
    return (
        <main className="project-page">

            {/* Dims the page when contextual help mode is active. */}
            {helpMode && (
                <div
                    className="fixed inset-0 z-40 bg-black/50"
                    aria-hidden="true"
                    onClick={onCloseHelp}
                />
            )}
            <div className="project-page-container">
                <button
                    type="button"
                    className={`project-back-button ${helpTextHighlight}`}
                    onClick={onBack}
                >
                    ← Tillbaka till sökresultat
                </button>
                <div className="project-page-layout">
                    <section className="project-main">
                        {project.area && (
                            <p className="project-category">
                                {project.area}
                            </p>
                        )}
                        <h1>{project.title}</h1>
                        <h2 className={helpTextHighlight}>
                            Om projektet
                        </h2>
                        <p>
                            {project.description ||
                                'Ingen beskrivning tillgänglig.'}
                        </p>
                    </section>
                    <aside className="project-facts">

                        <h2 className={helpTextHighlight}>
                            Projektfakta
                        </h2>
                        <p>
                            <strong className={helpTextHighlight}>
                                Organisation:
                            </strong>{' '}
                            {project.organization || '-'}
                        </p>
                        <p>
                            <strong className={helpTextHighlight}>
                                Plats:
                            </strong>{' '}
                            {project.location || '-'}
                        </p>

                        <p>
                            <strong className={helpTextHighlight}>
                                Status:
                            </strong>{' '}
                            {project.status || '-'}
                        </p>

                        {/* Display additional project facts */}
                        <ProjectFactCards
                            project={project}
                            helpHighlight={helpTextHighlight}
                        />
                    </aside>
                </div>
                {/* Display related projects */}
                <RelatedProjects
                    projects={relatedProjects}
                    onSelectProject={onSelectProject}
                    helpHighlight={helpTextHighlight}
                />

            </div>
        </main>
    );
}