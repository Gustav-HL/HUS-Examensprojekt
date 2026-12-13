import RelatedProjects from '../components/displayProject/RelatedProjects';
import ProjectFactCards from '../components/displayProject/ProjectFactCards';
import ProjectInformation from '../components/displayProject/ProjectInformation';
import { projectHelpTexts } from '../components/help/HelpTexts';
import HelpBox from '../components/help/HelpBox';
import OverviewHelp from '../components/help/OverviewHelp';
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

            if (!archive || !helpBox) {
                setArchiveConnector(null);
                return;
            }

            // Retrieves element positions relative to the viewport.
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
    }, [helpMode, project]);

    if (!project) {
        return (
            <main className="project-page">
                <p>Inget projekt har valts.</p>
            </main>
        );
    }
    /**
     * Extracts the creation date from the document metadata.
     *
     * @param {Object} project - Selected project.
     * @returns {string|null} Document creation date.
     */
    function getDate(project) {
        const date = project.creation_date;

        if (!date || date === 'None') {
            return null;
        }

        return date.split(' ')[0];
    }

    /**
     * Determines project status from the document file path.
     *
     * @param {Object} project - Selected project.
     * @returns {string} Project status.
     */
    function getStatus(project) {
        const path = String(project.file_path ?? '').toLowerCase();

        if (path.includes('avslutade')) {
            return 'Avslutat';
        }

        if (path.includes('pågående')) {
            return 'Pågående';
        }

        return '-';
    }

    // Organisations excluded from the extracted organisation list.
    const EXCLUDED_ORGS = [
        'hållbar utveckling skåne',
        'hut skåne'
    ];
    /**
     * Extracts and ranks organisations identified through NER.
     *
     * @param {Object} project - Selected project.
     * @param {number} [minScore=0.9] - Minimum entity confidence score.
     * @returns {Array} Identified organisations and occurrence counts.
     */
    function getOrgs(project, minScore = 0.9) {
        const counts = new Map();

        (project.entities ?? []).flat().forEach((entity) => {
            if (
                entity.entity_group !== 'ORG' ||
                entity.score < minScore
            ) {
                return;
            }

            const name = entity.word.trim();
            const key = name.toLowerCase();

            if (EXCLUDED_ORGS.some((excluded) => key.includes(excluded))) {
                return;
            }

            const previous = counts.get(key);

            counts.set(key, {
                name: previous?.name ?? name,
                count: (previous?.count ?? 0) + 1
            });
        });

        const all = [...counts.values()];

        // Remove shorter organisation names that match longer names.
        return all
            .filter((organisation) =>
                !all.some((other) =>
                    other !== organisation &&
                    other.name.length > organisation.name.length &&
                    other.name.toLowerCase().startsWith(
                        organisation.name.toLowerCase()
                    )
                )
            )
            .sort((a, b) => b.count - a.count);
    }

    // Retrieve related projects from the selected project.
    const relatedProjects =
        project.related_projects ?? project.relatedProjects ?? [];

    // Retrieve the document identifier used by the backend.
    const docId = project.doc_id ?? project.id;

    return (
        <main className="project-page">

            {/* Contextual help overlay.
                Highlighted elements are positioned above the overlay.
                Clicking the overlay closes contextual help mode. */}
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

                    {/* Displays project information and contextual help. */}
                    <ProjectInformation
                        project={project}
                        helpMode={helpMode}
                        helpHighlight={helpTextHighlight}
                    />

                    <div>
                        <aside className="project-facts">

                            {/* Displays contextual help for the project facts heading. */}
                            <div className={`relative w-fit ${helpMode ? 'z-50' : ''}`}>
                                <h2
                                    className={helpTextHighlight}
                                    aria-describedby={
                                        helpMode ? 'help-facts' : undefined
                                    }
                                >
                                    Projektfakta
                                </h2>

                                {helpMode && (
                                    <HelpBox id="help-facts" position="top">
                                        {projectHelpTexts.facts}
                                    </HelpBox>
                                )}
                            </div>

                            {/* Displays the document author. */}
                            <p>
                                <strong>Författare:</strong>{' '}
                                {project.author || '-'}
                            </p>

                            {/* Displays the document creation date. */}
                            <p>
                                <strong>Skapelsedatum:</strong>{' '}
                                {getDate(project) ?? '-'}
                            </p>

                            {/* Displays identified organisations and contextual help. */}
                            <p>
                                <span
                                    className={`relative inline-block ${
                                        helpMode ? 'z-50' : ''
                                    }`}
                                >
                                    <strong
                                        className={helpTextHighlight}
                                        aria-describedby={
                                            helpMode
                                                ? 'help-organization'
                                                : undefined
                                        }
                                    >
                                        Organisation:
                                    </strong>

                                    {helpMode && (
                                        <HelpBox
                                            id="help-organization"
                                            position="left"
                                        >
                                            {projectHelpTexts.organization}
                                        </HelpBox>
                                    )}
                                </span>

                                {' '}

                                {getOrgs(project)
                                    .map((organisation) => organisation.name)
                                    .join(', ') || '-'}
                            </p>

                            {/* Displays project status and contextual help. */}
                            <p>
                                <span
                                    className={`relative inline-block ${
                                        helpMode ? 'z-50' : ''
                                    }`}
                                >
                                    <strong
                                        className={helpTextHighlight}
                                        aria-describedby={
                                            helpMode
                                                ? 'help-status'
                                                : undefined
                                        }
                                    >
                                        Status:
                                    </strong>

                                    {helpMode && (
                                        <HelpBox
                                            id="help-status"
                                            position="left"
                                        >
                                            {projectHelpTexts.status}
                                        </HelpBox>
                                    )}
                                </span>

                                {' '}

                                {getStatus(project)}
                            </p>

                            {/* Displays additional project facts and contextual help. */}
                            <ProjectFactCards
                                project={project}
                                helpMode={helpMode}
                                helpHighlight={helpTextHighlight}
                            />

                        </aside>

                        {/* Opens the source document or its containing folder. */}
                        <div className="file-and-folder-button grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                className="project-file-path inline-flex w-full items-center justify-center gap-2 whitespace-nowrap"
                                onClick={() =>
                                    window.pywebview.api.get_file_path(docId)
                                }
                            >
                                <img
                                    src="/images/file.svg"
                                    alt=""
                                    aria-hidden="true"
                                    className="h-6 w-6 shrink-0 object-contain brightness-0 invert"
                                />

                                <span>Öppna dokument</span>
                            </button>

                            <button
                                type="button"
                                className="project-file-path inline-flex w-full items-center justify-center gap-2 whitespace-nowrap"
                                onClick={() =>
                                    window.pywebview.api.open_folder(docId)
                                }
                            >
                                <img
                                    src="/images/folder.svg"
                                    alt=""
                                    aria-hidden="true"
                                    className="h-5 w-6 shrink-0 object-contain brightness-0 invert"
                                />

                                <span>Öppna mapp</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Display guidance for interpreting document information. */}
                <OverviewHelp />

                {/* Display related documents. */}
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