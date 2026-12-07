import ProjectTags from './ProjectTags';
import HelpBox from '../help/HelpBox';
import { searchHelpTexts } from '../help/HelpTexts';
import './ProjectCard.css';

/**
 * Limits the displayed description to a specified character length.
 *
 * @param {string} text - Text to display.
 * @param {number} [maxLength=500] - Maximum character length.
 */
function LimitTextLength(text, maxLength = 500) {
    if (!text || text.length <= maxLength) {
        return text;
    }

    return text.slice(0, maxLength);
}

/**
 * Displays a clickable project card with its title, description,
 * optional area, matching entities and keywords, and contextual help.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Project data to display.
 * @param {Function} props.onSelectProject - Opens the selected project.
 * @param {string} [props.helpHighlight=''] - Contextual help highlight classes.
 */
function ProjectCard({
    project,
    onSelectProject,
    helpHighlight = ''
}) {
    const entities = (project.matched_ner ?? [])
        .map((match) => match.query_keyword);

    const keywords = (project.matched_keywords ?? [])
        .map((match) => match.query_keyword);

    return (
        <div className={`relative ${helpHighlight}`}>
            <button
                type="button"
                className="project-card"
                onClick={() => onSelectProject?.(project)}
                aria-describedby={helpHighlight ? 'help-project-card' : undefined}
            >
                {project.area && (
                    <p className="project-card-area">
                        {project.area}
                    </p>
                )}

                <h3>{project.title}</h3>

                <p className="project-card-description">
                    {LimitTextLength(project.preview_text, 500) ||
                        'Ingen beskrivning tillgänglig.'}
                </p>

                <footer className="mt-auto shrink-0 border-t
                    border-lightgray pt-[15px]
                    dark:border-accent/25">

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

            {/* Displays contextual help for the highlighted project card. */}
            {helpHighlight && (
                <HelpBox id="help-project-card" position="right">
                    {searchHelpTexts.viewProject}
                </HelpBox>
            )}
        </div>
    );
}

export default ProjectCard;