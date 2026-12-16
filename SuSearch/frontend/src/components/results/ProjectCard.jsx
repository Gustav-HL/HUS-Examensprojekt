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

// Mappnamn → etikett som visas före namnet
const CATEGORY_LABELS = {
  'Projekt Verksamhet Aktivitet': 'Projekt',
  'Ansökningar': 'Projekt',
  'Nätverken': 'Nätverk'
};

function getProjectOrNetworkName(project) {
    const folders = project.folder_elements ?? [];
    const pointer = folders.findIndex((folder) => Object.hasOwn(CATEGORY_LABELS, folder));

    if (pointer === -1) return folders[1] ?? '';

    const category = folders[pointer];
    let name = folders[pointer + 1];

    if (category === 'Projekt Verksamhet Aktivitet' && name === '0 avslutade projekt') {
        name = folders[pointer + 2];
    }

    return name ? `${CATEGORY_LABELS[category]}: ${name}` : '';
}

function ProjectCard({ project, onSelectProject, searchWords = [] }) {
    const date = project.creation_date ? new Date(project.creation_date) : null;
    const formattedDate = date && !isNaN(date.getTime())
        ? date.toLocaleDateString('sv-SE')
        : '';

    const folderName = getProjectOrNetworkName(project);
    const isNetwork = folderName.startsWith('Nätverk:');

    const entities = (project.matched_ner ?? []).map((item) => item.document_keyword);
    const keywords = [...(project.keywords ?? [])]
        .sort((a, b) => (a.score ?? Infinity) - (b.score ?? Infinity))
        .map((item) => item.keyword);

    const uniqueTags = new Map();
    [...entities, ...keywords]
        .filter((word) => typeof word === 'string')
        .map((word) => word.trim())
        .filter((word) => word && !searchWords.includes(word.toLowerCase()))
        .forEach((word) => {
            const key = word.toLowerCase();
            if (!uniqueTags.has(key)) uniqueTags.set(key, word);
        });
    const tags = [...uniqueTags.values()].slice(0, 3);

     return (
        <button type="button" className="project-card" onClick={() => onSelectProject?.(project)}>
            {folderName && (
                <span className={`project-card-tab${isNetwork ? ' project-card-tab--network' : ''}`}>
                    {folderName}
                </span>
            )}

            <span className="project-card-body">
                <span className="project-card-meta">
                    <span title="Datum då dokumentet skapades">{formattedDate}</span>
                    <span title="Dokumentets författare">{project.author}</span>
                </span>

                <span className="project-card-title" title="Dokumentets filnamn">
                    {project.title}
                </span>

                <span className="project-card-description">
                    {limitTextLength(project.preview_text) || 'Ingen beskrivning tillgänglig.'}
                </span>

                <span className="project-card-footer">
                    {tags.map((tag) => (
                        <span key={tag} className="project-card-tag">{tag}</span>
                    ))}
                </span>
            </span>
        </button>
    );
}

export default ProjectCard;