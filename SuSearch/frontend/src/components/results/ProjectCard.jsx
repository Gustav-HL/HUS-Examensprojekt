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

function limitTextLength(text, maxLength = 500) {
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

const CATEGORY_LABELS = {
  'Projekt Verksamhet Aktivitet': 'Projekt',
  'Ansökningar': 'Projekt',
  'Nätverken': 'Nätverk'
};

function getProjectOrNetworkName(project) {
    const folders = project.folder_elements ?? [];
    const pointer = folders.findIndex((folder) => Object.hasOwn(CATEGORY_LABELS, folder));


    if (pointer === -1) return '';


    const category = folders[pointer];
    let name = folders[pointer + 1];


    if (category === 'Projekt Verksamhet Aktivitet' && name === '0 avslutade projekt') {
        name = folders[pointer + 2];
    }


    return name ? `${CATEGORY_LABELS[category]}: ${name}` : '';
}

function getTitle(project) {
    return project.title?.replace(/\.(txt|pdf|docx)$/i, '') ?? '';
}


function ProjectCard({ project, onSelectProject, searchWords = [] }) {

    const valid_date = project.creation_date ? new Date(project.creation_date) : null;
    const year = valid_date && !isNaN(valid_date.getTime())
        ? valid_date.toLocaleDateString("sv-SE")
        : "";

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
                <p className="project-card-info" title="Datum då dokumentet skapades">
                    {year || ''}
                </p>
                <p className="project-card-info" title="Dokumentets författare">
                    {project.author || ''}
                </p>
            </div>

            <h3 
                title="Dokumentets filnamn">{getTitle(project)}
            </h3>

            {proj && (
            <h4 className="project-card-project-header">
                {getProjectOrNetworkName(project)}
            </h4>
            )}
            <p className="project-card-description">
                {limitTextLength(project.preview_text, 500) || "Ingen beskrivning tillgänglig."}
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