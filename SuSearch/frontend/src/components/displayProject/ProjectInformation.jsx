/**
 * Displays the main information about a selected project,
 * including its area, title and description.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - The project to display.
 */
export default function ProjectInformation({ project }) {
    if (!project) {
        return null;
    }

    return (
       <section className="project-main min-w-0 space-y-6">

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

            {/* dokument description. */}
            <div className="space-y-3">
                <h2 className="
                    font-heading text-2xl font-bold
                    text-primary dark:text-accent
                ">
                    Utdrag från dokument
                </h2>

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