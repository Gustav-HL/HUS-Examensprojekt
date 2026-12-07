import RelatedProjects from '../components/displayProject/RelatedProjects';
import ProjectFactCards from '../components/displayProject/ProjectFactCards';
import ProjectInformation from '../components/displayProject/ProjectInformation';
import { projectHelpTexts } from '../components/help/HelpTexts';
import HelpBox from '../components/help/HelpBox';
import { useState, useLayoutEffect } from 'react';
import './ProjectPage.css';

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

    // Stores the connector coordinates between the archive button and help box.
    const [archiveConnector, setArchiveConnector] = useState(null);

    // Updates the connector when contextual help is active.
    useLayoutEffect(() => {
        if (!helpMode || !project) {
            setArchiveConnector(null);
            return;
        }

        const updateConnector = () => {
            const archive = document.getElementById('help-archive-target');
            const helpBox = document.getElementById('help-back');

            if (!archive || !helpBox) return;

            // Retrieves the size and position of both elements
            // relative to the viewport.
            const archiveRect = archive.getBoundingClientRect();
            const boxRect = helpBox.getBoundingClientRect();

            setArchiveConnector({
                x1: archiveRect.left + archiveRect.width / 2,
                y1: archiveRect.bottom,
                x2: boxRect.left + boxRect.width / 2,
                y2: boxRect.top
            });
        };

        updateConnector();

        window.addEventListener('resize', updateConnector);
        window.addEventListener('scroll', updateConnector, true);

        return () => {
            window.removeEventListener('resize', updateConnector);
            window.removeEventListener('scroll', updateConnector, true);
        };

        // Recalculates the connector when help mode or the selected project changes.
    }, [helpMode, project]);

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

    // Retrieves the document identifier used by the backend.
    const docId = project.doc_id ?? project.id;

    return (
        <main className="project-page">

            {/* Contextual help overlay.
                Covers the entire viewport with a semi-transparent black background.
                Elements using the highlight classes are positioned above the overlay.
                Clicking the overlay closes help mode. */}
            {helpMode && (
                <div
                    className="fixed inset-0 z-40 bg-black/50"
                    aria-hidden="true"
                    onClick={onCloseHelp}
                />
            )}

            {/* Connects the archive button to the shared navigation help box. */}
            {helpMode && archiveConnector && (
                <svg
                    className="fixed inset-0 z-50 h-full w-full pointer-events-none"
                    aria-hidden="true"
                >
                    <line
                        x1={archiveConnector.x1}
                        y1={archiveConnector.y1}
                        x2={archiveConnector.x2}
                        y2={archiveConnector.y2}
                        stroke="white"
                        strokeWidth="2"
                    />
                </svg>
            )}

            <div className="project-page-container">

                {/* Displays contextual help for the back button. */}
                <div className={`relative w-fit ${helpMode ? 'z-50' : ''}`}>
                    <button
                        type="button"
                        className={`project-back-button ${helpTextHighlight}`}
                        onClick={onBack}
                        aria-describedby={helpMode ? 'help-back' : undefined}
                    >
                        ← Tillbaka till sökresultat
                    </button>

                    {helpMode && (
                        <HelpBox id="help-back" position="right">
                            {projectHelpTexts.back}
                        </HelpBox>
                    )}
                </div>

                <div className="project-page-layout">

                    {/* Passes contextual help state and highlight classes
                        to the project information component. */}
                    <ProjectInformation
                        project={project}
                        helpMode={helpMode}
                        helpHighlight={helpTextHighlight}
                    />

                    <div>
                        {/* Highlights individual project fact headings and labels
                            while keeping their corresponding values dimmed. */}
                        <aside className="project-facts">

                            {/* Displays contextual help for the project facts heading. */}
                            <div className={`relative w-fit ${helpMode ? 'z-50' : ''}`}>
                                <h2
                                    className={helpTextHighlight}
                                    aria-describedby={helpMode ? 'help-facts' : undefined}
                                >
                                    Projektfakta
                                </h2>

                                {helpMode && (
                                    <HelpBox id="help-facts" position="top">
                                        {projectHelpTexts.facts}
                                    </HelpBox>
                                )}
                            </div>

                            {/* Organisation label with contextual help. */}
                            <p>
                                <span className={`relative inline-block ${helpMode ? 'z-50' : ''}`}>
                                    <strong
                                        className={helpTextHighlight}
                                        aria-describedby={helpMode ? 'help-organization' : undefined}
                                    >
                                        Organisation:
                                    </strong>

                                    {helpMode && (
                                        <HelpBox id="help-organization" position="left">
                                            {projectHelpTexts.organization}
                                        </HelpBox>
                                    )}
                                </span>
                                {' '}
                                {project.organization || '-'}
                            </p>

                            {/* Location label with contextual help. */}
                            <p>
                                <span className={`relative inline-block ${helpMode ? 'z-50' : ''}`}>
                                    <strong
                                        className={helpTextHighlight}
                                        aria-describedby={helpMode ? 'help-location' : undefined}
                                    >
                                        Plats:
                                    </strong>

                                    {helpMode && (
                                        <HelpBox id="help-location" position="right">
                                            {projectHelpTexts.location}
                                        </HelpBox>
                                    )}
                                </span>
                                {' '}
                                {project.location || '-'}
                            </p>

                            {/* Status label with contextual help. */}
                            <p>
                                <span className={`relative inline-block ${helpMode ? 'z-50' : ''}`}>
                                    <strong
                                        className={helpTextHighlight}
                                        aria-describedby={helpMode ? 'help-status' : undefined}
                                    >
                                        Status:
                                    </strong>

                                    {helpMode && (
                                        <HelpBox id="help-status" position="left">
                                            {projectHelpTexts.status}
                                        </HelpBox>
                                    )}
                                </span>
                                {' '}
                                {project.status || '-'}
                            </p>

                            {/* Displays additional project facts and passes
                                contextual help properties to the fact cards. */}
                            <ProjectFactCards
                                project={project}
                                helpMode={helpMode}
                                helpHighlight={helpTextHighlight}
                            />

                        </aside>

                        {/* Opens the source document or its containing folder. */}
                        <div className="file-and-folder-button">
                            <button
                                type="button"
                                className="project-file-path"
                                onClick={() => window.pywebview.api.get_file_path(docId)}
                            >
                                Öppna Dokument
                            </button>

                            <button
                                type="button"
                                className="project-file-path"
                                onClick={() => window.pywebview.api.open_folder(docId)}
                            >
                                Öppna Folder
                            </button>
                        </div>
                    </div>

                </div>

                {/* Displays related projects and passes contextual
                    help properties to the related projects component. */}
                <RelatedProjects
                    projects={relatedProjects}
                    onSelectProject={onSelectProject}
                    helpMode={helpMode}
                    helpHighlight={helpTextHighlight}
                />

            </div>
        </main>
    );
}