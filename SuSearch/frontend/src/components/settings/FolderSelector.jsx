import HelpBox from '../help/HelpBox';
import { searchHelpTexts } from '../help/HelpTexts';

/**
 * Displays the selected folder and allows users
 * to choose or change the folder for scanning.
 * 
 * @param {Object} props - Component properties.
 * @param {string} props.selectedFolder - Currently selected folder path.
 * @param {Function} props.onSelectFolder - Handles folder selection.
 * @param {boolean} [props.disabled=false] - Disables folder selection.
 * @param {boolean} [props.helpMode=false] - Indicates if contextual help is active.
 */
export default function FolderSelector({
    selectedFolder,
    onSelectFolder,
    disabled = false,
    helpMode = false
}) {

    // Highlights the folder selector when contextual help is active.
    const helpHighlight = helpMode
        ? 'relative z-50 rounded-lg shadow-[0_0_8pt_#fff] bg-background! dark:bg-navy!'
        : '';

    return (
        <section
            className={`folder-selector ${helpHighlight}`}
            aria-describedby={helpMode ? 'help-folder' : undefined}
            >
            <h2>Projektmapp</h2>
            <p> {selectedFolder || "Ingen mapp vald."}
            </p>


            <button type="button" onClick={onSelectFolder} disabled={disabled}>
                {selectedFolder ? "Ändra mapp" : "Välj mapp"} 
            </button>

            {/* Displays contextual help for the folder selector. */}
            {helpMode && (
                <HelpBox id="help-folder" position="top">
                    {searchHelpTexts.folder}
                </HelpBox>
            )}
        </section>
    );
}