import HelpBox from '../help/HelpBox';

/**
 * Displays the main information about a selected project.
 * Shows the project's area, title and description.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - The project to display.
 * @param {boolean} [props.helpMode=false] - Indicates if contextual help is active.
 * @param {string} [props.helpHighlight=''] - Contextual help highlight classes.
 */

export default function ProjectInformation({
    project,
    helpMode = false,
    helpHighlight = ''
}) {
    if (!project) {
        return null;
    }

    return (
        <section className="project-main">
            {project.area && (
                <p className="project-category">{project.area}</p>
            )}

            <h1>{project.title || 'Namnlöst projekt'}</h1>

            <div>
                <div className={`relative w-fit ${helpMode ? 'z-50' : ''}`}>
                    <h2
                        className={helpHighlight}
                        aria-describedby={helpMode ? 'help-about' : undefined}
                    >
                        Om projektet
                    </h2>

                    {helpMode && (
                        <HelpBox
                            id="help-about"
                            className="left-full top-0 ml-4"
                        >
                            Läs texten från dokumentet för att bedöma
                            om träffen är användbar för dig.
                        </HelpBox>
                    )}
                </div>

                <p>
                    {project.description ||
                        'Ingen tillgänglig beskrivning'}
                </p>
            </div>
        </section>
    );
}