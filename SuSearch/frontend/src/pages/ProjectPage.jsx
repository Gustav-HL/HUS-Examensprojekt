import DocumentKeywords from '../components/displayProject/DocumentKeywords';
import ProjectInformation from '../components/displayProject/ProjectInformation';
import './ProjectPage.css';
import OverviewHelp from '../components/help/OverviewHelp';

/**
 * Displays information about the selected project
 * and its related projects.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Selected project.
 * @param {Function} props.onBack - Returns to search results.
 */
export default function ProjectPage({ project, onBack }) {
    console.log(project)
    if (!project) {
        return (
            <main className="project-page">
                <p>Inget dokument har valts.</p>
            </main>
        );
    }

    function getDate(project) {
        const date = project.creation_date;

        if (!date || date === 'None') {
            return null;
        }

        return date.split(' ')[0];
    }

    function getStatus(project) {
        const elements = Array.isArray(project?.folder_elements) ? project.folder_elements : [];

        if (elements.includes('avslutade grupper') || elements.includes('0 avslutade projekt')) {
            return 'Avslutat';
        } else {
            return 'Pågående';
        }

        return '-';
    }

    const excludedOrgs = ['hållbar utveckling skåne', 'hut skåne'];

    function getOrgs(project, minScore = 0.9) {
        const counts = new Map();

        (project.entities ?? []).flat().forEach(entity => {
            if (entity.entity_group !== 'ORG' || entity.score < minScore) {
                return;
            }

            const name = entity.word.trim();
            const key = name.toLowerCase();

            if (excludedOrgs.some(org => key.includes(org))) {
                return;
            }

            const previous = counts.get(key);

            counts.set(key, {
                name: previous?.name ?? name,
                count: (previous?.count ?? 0) + 1,
            });
        });

        const allOrgs = [...counts.values()];

        return allOrgs
            .filter(org => !allOrgs.some(other =>
                other !== org &&
                other.name.length > org.name.length &&
                other.name.toLowerCase().startsWith(org.name.toLowerCase())
            ))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);
    }

    function getPers(project, minScore = 0.9) {
        const counts = new Map();

        (project.entities ?? []).flat().forEach(e => {
            if (e.entity_group !== 'PER' || e.score < minScore) return;
            const name = e.word.trim();
            const wordCount = name.split(/\s+/).length;
            if (wordCount < 2 || wordCount > 4) return;
            const key = name.toLowerCase();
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
            .slice(0, 10);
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
                    <div className="project-left-column">
                        <ProjectInformation project={project} />
                    </div>

                    <div>
                        <aside className="project-facts">
                            <h2>Faktaruta</h2>

                            <p>
                                <strong>Författare:</strong>{' '}
                                {project.author || '-'}
                            </p>

                            <p>
                                <strong>Skapelsedatum:</strong>{' '}
                                {getDate(project) ?? '-'}
                            </p>

                            <p>
                                <strong>Organisationer:</strong>{' '}
                                {getOrgs(project).map(o => o.name).join(', ') || '-'}
                            </p>

                            <p>
                                <strong>Personer:</strong>{' '}
                                {getPers(project).map(p => p.name).join(', ') || '-'}
                            </p>

                            <p>
                                <strong>Status:</strong>{' '}
                                {getStatus(project)}
                            </p>

                          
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
                                <span>Öppna dokument</span>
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
                                <span>Visa i mapp</span>
                            </button>
                        </div>
                    </div>

                  <DocumentKeywords key={docId} project={project} />
                </div>
                        
          

                <OverviewHelp />
            </div>
        </main>
    );
}