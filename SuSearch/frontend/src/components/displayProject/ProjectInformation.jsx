import HelpBox from '../help/HelpBox';

/**
 * Displays the main information about a selected project,
 * including its area, title and description.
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
    const year = project.creation_date
         ? new Date(project.creation_date).getFullYear()
         : null;

    return (
        <section className="min-w-0 space-y-6">

            {/* Project area or theme. */}
            {project.area && (
                <p className="
                    font-ui text-xs font-bold uppercase
                    tracking-wider text-secondary
                    wrap-anywhere dark:text-accent
                ">
                    {project.area}
                </p>
            )}

            {/* Responsive project title. */}
            <h1 className="
                font-heading text-3xl font-bold leading-tight
                text-primary wrap-anywhere
                sm:text-4xl md:text-5xl
                dark:text-accent
            ">
                {project.title || 'Namnlöst projekt'}
            </h1>
            <p className="text-sm">
             {year || 'Årtal saknas'}
            </p>

            {/* Project description with contextual help. */}
            <div className="space-y-3">
                <div className={`relative w-fit ${helpMode ? 'z-50' : ''}`}>
                    <h2
                        className={`
                            font-heading text-2xl font-bold
                            text-primary dark:text-accent
                            ${helpHighlight}
                        `}
                        aria-describedby={helpMode ? 'help-about' : undefined}
                    >
                        Om projektet
                    </h2>

                    {helpMode && (
                        <HelpBox
                            id="help-about"
                            position="bottom"
                        >
                            Läs texten från dokumentet för att bedöma
                            om träffen är användbar för dig.
                        </HelpBox>
                    )}
                </div>

                <p className="
                    max-w-3xl font-body text-base leading-relaxed
                    text-navy wrap-anywhere
                    dark:text-white/85
                ">
                    {project.description || 'Ingen tillgänglig beskrivning'}
                </p>
            </div>

        </section>
    );
}