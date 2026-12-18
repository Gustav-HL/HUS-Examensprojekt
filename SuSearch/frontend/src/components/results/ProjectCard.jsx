import ProjectTags from "./ProjectTags";
import { classifyKeyword } from '../displayProject/keywordCategories';


import './ProjectCard.css';
/**
 * Displays a project card with its title, description,
 * optional details, tags section, and navigation button.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Project data to display.
 * @param {string[]} [props.project.tags] - Tags to display when the list isn't empty.
 * @param {Function} props.onSelectProject - Opens the selected project.
 * 
 */

function limitTextLength(text, maxLength = 150) {
    if (!text || text.length <= maxLength)
        return text;

    const shortText = text.split(". ").join(". ").slice(0, maxLength);
    return shortText + '...';
}
// function LimitProjectTagLength(tags, maxLength = 100){
//     if (!tags || tags.length <= maxLength)
//         return tags;
//
//     const shortTagsLenght = tags.split(". ").slice(3).join(". ").slice(0, maxLength);
//     return shortTagsLenght;
// }

function getProjectOrNetworkName(project) {
    const originalFolders = Array.isArray(project?.folder_elements)
        ? project.folder_elements
        : [];

    const folders = originalFolders
        .filter((folder) => typeof folder === 'string' && folder.trim().length > 0)
        .map((folder) => folder.trim().toLowerCase());
    const networkIndex = folders.indexOf('nätverken');

    if (networkIndex !== -1) {
        let nameIndex = networkIndex + 1;

        if (folders[nameIndex] === 'avslutade grupper') {
            nameIndex++;
        }

        const name = originalFolders[nameIndex];
        return name ? `Nätverk: ${name.trim()}` : '';
    }

    const projectIndex = folders.indexOf('projekt verksamhet aktivitet');

    if (projectIndex !== -1) {
        let nameIndex = projectIndex + 1;

        if (folders[nameIndex] === '0 avslutade projekt') {
            nameIndex++;
        }

        const name = originalFolders[nameIndex];
        return name ? `Projekt: ${name.trim()}` : '';
    }

    return '';
}

function getTitle(project) {
    return project.title?.replace(/\.(txt|pdf|docx)$/i, '') ?? '';
}


function ProjectCard({ project, onSelectProject, searchWords = [] }) {

    const valid_date = project.creation_date ? new Date(project.creation_date) : null;
    const year = valid_date && !isNaN(valid_date.getTime())
        ? valid_date.toLocaleDateString("sv-SE")
        : "";

    const folderName = getProjectOrNetworkName(project);
    const isNetwork = folderName.startsWith('Nätverk:');

    const folderType = folderName ? folderName.split(':')[0] : '';
    const folderNameOnly = folderName ? folderName.split(':').slice(1).join(':').trim() : '';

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
    )].slice(0, 15);
    
    return (
        <button className="project-card" onClick={() => onSelectProject?.(project)}>
            <span className={`project-card-tab${isNetwork ? ' project-card-tab--network' : ''} ${!folderName ? 'project-card-tab--hidden' : ''}`}>
                {folderType || '\u00A0'}
            </span>

            <span className="project-card-body">
                <span className="project-card-meta">
                    <p className="project-card-info" title="Datum då dokumentet skapades">
                        {year || ''}
                    </p>
                    <p className="project-card-info" title="Dokumentets författare">
                        {project.author || ''}
                    </p>
                </span>
                <h3
                    className="project-card-project"
                    title="Dokumentets projektnamn"
                >
                    {folderNameOnly}
                </h3>
                <h3
                    className="project-card-title"
                    title="Dokumentets filnamn"
                >
                    {getTitle(project)}
                </h3>

                <p className="project-card-description">
                    {limitTextLength(project.preview_text, 150) || "Ingen beskrivning tillgänglig."}
                </p>

                <footer className="shrink-0 border-t border-lightgray pt-2 dark:border-accent/25">
                    {(entities.length > 0 || keywords.length > 0) && (
                        <div className="project-card-tags flex-1 min-w-0">
                            <ProjectTags entities={entities} keywords={keywords} />
                        </div>
                    )}
                </footer>
            </span>
        </button>
    );
}
export default ProjectCard;