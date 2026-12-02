import RelatedProjects from '../components/displayProject/RelatedProjects';
import ProjectFactCards from '../components/displayProject/ProjectFactCards';
import ProjectInformation from '../components/displayProject/ProjectInformation';
import './ProjectPage.css';
import ProjectInformation from '../components/displayProject/ProjectInformation';
import { projectHelpTexts } from '../components/help/HelpTexts';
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
 * 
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

            {/* Contextual help overlay.
            Covers the entire viewport with a semi-transparent black background.
            Elements using the highlight classes are positioned above the overlay.
            Clicking the overlay closes help mode */}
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
                    
                        {/* Passes the contextual help state and highlight classes  to the project information component. */}
                        <ProjectInformation
                        project={project}
                        helpMode={helpMode}
                        helpHighlight={helpTextHighlight}
                        />
                        
                        {/* Highlights individual project fact headings and labels while keeping their corresponding values dimmed. */}
                        <aside className="project-facts">

                        <h2 className={helpTextHighlight}>
                            Projektfakta
                        </h2>
                        <p>
                            <strong className={helpTextHighlight}>
                                Organisation:
                            </strong>{' '}
                    <ProjectInformation project={project} />

     

                        <p>
                            <strong>Organisation:</strong>{' '}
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

                        {/* Display additional project facts and passes the highlight classes to the corresponding fact labels.*/}
                        <ProjectFactCards
                            project={project}
                            helpHighlight={helpTextHighlight}
                        />
                    </aside>
                </div>
                {/* Display related projects and passes the highlight classes to the related projects component*/}
                <RelatedProjects
                    projects={relatedProjects}
                    onSelectProject={onSelectProject}
                    helpHighlight={helpTextHighlight}
                />

            </div>
        </main>
    );
