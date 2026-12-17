import ProjectTags from './ProjectTags';
import HelpBox from '../help/HelpBox';
import { searchHelpTexts } from '../help/HelpTexts';
import './ProjectCard.css';

/**
 * Limits the displayed description to a specified character length.
 *
 * @param {string} text - Text to display.
 * @param {number} [maxLength=500] - Maximum character length.
 * @returns {string} The original or shortened text.
 */
function LimitTextLength(text, maxLength = 500) {
    if (!text || text.length <= maxLength) {
        return text;
    }

    return text.slice(0, maxLength);
}

/**
 * Displays a clickable project card with its title, creation date,
 * description, optional area, entities, keywords and contextual help.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Project data to display.
 * @param {Function} props.onSelectProject - Opens the selected project.
 * @param {string[]} [props.searchWords=[]] - Words excluded from displayed tags.
 * @param {string} [props.helpHighlight=''] - Contextual help highlight classes.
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

const CATEGORY_LABELS = {
  'Projekt Verksamhet Aktivitet': 'Projekt',
  'Ansökningar': 'Projekt',
  'Nätverken': 'Nätverk'
};

function getProjectOrNetworkName(project) {
    const originalFolders = project.folder_elements ?? [];
    const folders = originalFolders.map(folder =>
        folder.trim().toLowerCase()
    );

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

    const proj = project.folder_elements?.[0]?.trim() || null;

    // Extract unique matching entities and exclude search words.
    const entities = [...new Set(
        (project.matched_ner ?? [])
            .map((item) => item.document_keyword)
            .filter((word) => typeof word === 'string')
            .map((word) => word.trim())
            .filter((word) =>
                word && !searchWords.includes(word.toLowerCase())
            )
    )].slice(0, 2);

    // Sort extracted keywords by YAKE score and exclude search words.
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

            {project.folder_elements?.length > 0 && (
                <h4 className={`project-network-name ${
                    getProjectOrNetworkName(project).trim().toLowerCase().startsWith('nätverk')
                        ? 'text-navy'
                        : 'text-emerald-600'
                }`}>
                    {getProjectOrNetworkName(project)}
                </h4>
            )}

            <h3 
                title="Dokumentets filnamn">{getTitle(project)}
            </h3>

            <p className="project-card-description">
                {limitTextLength(project.preview_text, 150) || "Ingen beskrivning tillgänglig."}
            </p>

            <footer className="mt-auto shrink-0 border-t
                   border-lightgray pt-[15px]
                   dark:border-accent/25">
                {(entities.length > 0 || keywords.length > 0) && (
                    <div className="project-card-tags flex-1 min-w-0">
                        <ProjectTags entities={entities} keywords={keywords} />
                    </div>
                )}

                <div className="flex items-center justify-between">
                    <p
                        className="cursor-help text-sm"
                        title="Datum då dokumentet skapades"
                    >
                        Skapat: {year || 'Årtal saknas'}
                    </p>
                    <p
                        className="cursor-help text-sm"
                        title="Dokumentets författare"
                    >
                        {project.author || ''}
                    </p>
                </div>

                <h3>{project.title}</h3>

                <p className="project-card-description">
                    {LimitTextLength(project.preview_text, 500) ||
                        'Ingen beskrivning tillgänglig.'}
                </p>

                <footer className="mt-auto shrink-0 border-t
                    border-lightgray pt-[15px]
                    dark:border-accent/25"
                >
                    {(entities.length > 0 || keywords.length > 0) && (
                        <div className="project-card-tags flex-1 min-w-0">
                            <ProjectTags
                                entities={entities}
                                keywords={keywords}
                            />
                        </div>
                    )}
                </footer>
            </button>

            {helpHighlight && (
                <HelpBox id="help-project-card" position="right">
                    {searchHelpTexts.viewProject}
                </HelpBox>
            )}
        </div>
    );
}

export default ProjectCard;