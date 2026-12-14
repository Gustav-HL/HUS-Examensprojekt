import ProjectTags from "./ProjectTags";
import './ProjectCard.css';
/**
 * Displays a project card with its title, description,
 * optional details, tags section, and navigation button.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Project data to display.
 * @param {string[]} [props.project.tags] - Tags to display when the list isn't empty.
 * @param {Function} props.onSelectProject - Opens the selected project.
 */

function LimitTextLength(text, maxLength = 500) {
    if (!text || text.length <= maxLength)
        return text;

    const shortText = text.split(". ").join(". ").slice(0, maxLength);
    return shortText;
}
// function LimitProjectTagLength(tags, maxLength = 100){
//     if (!tags || tags.length <= maxLength)
//         return tags;
//
//     const shortTagsLenght = tags.split(". ").slice(3).join(". ").slice(0, maxLength);
//     return shortTagsLenght;
// }

function ProjectCard({ project, onSelectProject, searchWords = [] }) {

    const year = project.creation_date
        ? new Date(project.creation_date).toLocaleDateString("sv-SE")
        : null;

    const proj = project.folder_elements?.[0]?.trim() || null;

    const entities = [...new Set(
        (project.matched_ner ?? [])
            .map((item) => item.document_keyword)
            .filter((word) => typeof word === 'string')
            .map((word) => word.trim())
            .filter((word) => word && !searchWords.includes(word.toLowerCase()))
    )].slice(0, 2);

    const keywords = [...new Set(
        [...(project.keywords ?? [])]
            .sort((a, b) => (a.score ?? Infinity) - (b.score ?? Infinity))
            .map((item) => item.keyword)
            .filter((word) => typeof word === 'string')
            .map((word) => word.trim().toLowerCase())
            .filter((word) => word && !searchWords.includes(word))
    )].slice(0, 5);

    return (
        <button className="project-card" onClick={() => onSelectProject?.(project)}>
            {project.area && (
                <p className="project-card-area">
                    {project.area}
                </p>
            )}
            <div className="flex items-center justify-between">
                <p className="text-sm cursor-help" title="Datum då dokumentet skapades">
                    {year || 'Årtal saknas'}
                </p>
                <p className="text-sm cursor-help" title="Dokumentets författare">
                    {project.author || ''}
                </p>
            </div>

            <h3>{project.title}</h3>
            {proj && (
            <h4 className="project-card-project-header">
                {proj}
            </h4>
            )}
            <p className="project-card-description">
                {LimitTextLength(project.preview_text, 500) || "Ingen beskrivning tillgänglig."}
            </p>

            <footer className="mt-auto shrink-0 border-t
                   border-lightgray pt-[15px]
                   dark:border-accent/25">
                {(entities.length > 0 || keywords.length > 0) && (
                    <div className="project-card-tags flex-1 min-w-0">
                        <ProjectTags entities={entities} keywords={keywords} />
                    </div>
                )}

            </footer>
        </button>
    );
}
export default ProjectCard;