import DocumentKeywords from '../components/displayProject/DocumentKeywords';
import ProjectFactCards from '../components/displayProject/ProjectFactCards';
import ProjectInformation from '../components/displayProject/ProjectInformation';
import './ProjectPage.css';

/**
 * Displays information about the selected project
 * and its related projects.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Selected project.
 * @param {Function} props.onBack - Returns to search results.
 */
export default function ProjectPage({ 
    project, 
    onBack }) {
    if (!project) {
        return (
            <main className="project-page">
                <p>Inget projekt har valts.</p>
            </main>
        );
    }

    function getDate(project) {
        const d = project.creation_date;
        if (!d || d === 'None') return null;
        return d.split(' ')[0]; 
    }

    function getStatus(project) {
        const path = String(project.file_path ?? '').toLowerCase();

        if (path.includes('avslutade')) return 'Avslutat';
        if (path.includes('pågående')) return 'Pågående';
        return '-';
    }
    
    const EXCLUDED_ORGS = ['hållbar utveckling skåne', "hut skåne"];

    function getOrgs(project, minScore = 0.9) {
        const counts = new Map();

        (project.entities ?? []).flat().forEach(e => {
            if (e.entity_group !== 'ORG' || e.score < minScore) return;

            const name = e.word.trim();
            const key = name.toLowerCase();

            if (EXCLUDED_ORGS.some(ex => key.includes(ex))) return;

            const prev = counts.get(key);
            counts.set(key, { name: prev?.name ?? name, count: (prev?.count ?? 0) + 1 });
        });

        const all = [...counts.values()];

        return all
            .filter(a => !all.some(b =>
            b !== a &&
            b.name.length > a.name.length &&
            b.name.toLowerCase().startsWith(a.name.toLowerCase())
            ))
            .sort((a, b) => b.count - a.count)
    }


    const docId = project.doc_id ?? project.id;


      return (
        <main className="project-page">
            <div className="project-page-container">

                <button
                    type="button"
                    className="project-back-button"
                    onClick={onBack}
                >
                    ← Tillbaka till sökresultat
                </button>

                <div className="project-page-layout">

                    {/* Left column: project information and document keywords */}
                    <div className="project-left-column">

                        <ProjectInformation project={project} />

                        <DocumentKeywords project={project} />

                    </div>

                    {/* Right column: project facts and file actions */}
                    <div>
                        <aside className="project-facts">
                            <h2>Projektfakta</h2>

                            <p>
                                <strong>Author:</strong>{' '}
                                {project.author || '-'}
                            </p>

                            <p>
                                <strong>Creation date:</strong>{' '}
                                {getDate(project) ?? '-'}
                            </p>

                            <p>
                                <strong>Organisation:</strong>{' '}
                                {getOrgs(project).map(o => o.name).join(', ') || '-'}
                            </p>

                            <p>
                                <strong>Status:</strong>{' '}
                                {getStatus(project) || '-'}
                            </p>

                            {/* Display additional project facts */}
                            <ProjectFactCards project={project} />

                        </aside>

                        <div className="file-and-folder-button grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                className="project-file-path inline-flex w-full items-center justify-center gap-2 whitespace-nowrap"
                                onClick={() => window.pywebview.api.get_file_path(docId)}
                            >
                                <img
                                    src="/images/file.svg"
                                    alt=""
                                    aria-hidden="true"
                                    className="h-6 w-6 shrink-0 object-contain brightness-0 invert"
                                />
                                <span>Öppna Dokument</span>
                            </button>

                            <button
                                type="button"
                                className="project-file-path inline-flex w-full items-center justify-center gap-2 whitespace-nowrap"
                                onClick={() => window.pywebview.api.open_folder(docId)}
                            >
                                <img
                                    src="/images/folder.svg"
                                    alt=""
                                    aria-hidden="true"
                                    className="h-5 w-6 shrink-0 object-contain brightness-0 invert"
                                />
                                <span>Öppna Folder</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}