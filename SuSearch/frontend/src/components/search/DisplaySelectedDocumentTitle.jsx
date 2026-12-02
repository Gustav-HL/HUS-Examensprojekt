import HelpBox from '../help/HelpBox';
import { searchHelpTexts } from '../help/HelpTexts';
import './DisplaySelectedDocumentTitle.css'

export default function DisplaySelectedDocumentTitle({ 
    file, 
    onRemove,
    helpMode = false,    // Controls the visibility of help boxes.
    helpHighlight = ''   // Applies highlight classes to selected elements.
     }) {
    if (!file) return null;

    return (
        <div 
            className={`selected-document ${helpHighlight} ${
                helpMode ? 'bg-background! dark:bg-navy!' : ''
                }`}
                aria-describedby={helpMode ? 'help-selectedDocument' : undefined}
                >
            <svg xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                className="selected-document-icon"
            >
                <path
                    d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
                />
                <path d="M14 2v5a1 1 0 0 0 1 1h5"/>
                <path d="M10 9H8"/>
                <path d="M16 13H8"/>
                <path d="M16 17H8"/>
            </svg>

            <div className="selected-document-info">
                <span className="selected-document-label">
                    Valt dokument
                </span>

                <span className="selected-document-name" title={file.name}>
                    {file.name}
                </span>
            </div>

            <button
                type="button"
                onClick={onRemove}
                className="remove-document-btn"
                aria-label="Ta bort dokument"
                title="Ta bort dokument"
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    <path d="m18 6-12 12" />
                    <path d="m6 6 12 12" />
                </svg>
            </button>
            {/* Displays contextual help for the selected document. */}
            {helpMode && (
                <HelpBox id="help-selectedDocument" position="bottom">
                    {searchHelpTexts.selectedDocument}
                    </HelpBox>
                )}
                </div>
                );
            }