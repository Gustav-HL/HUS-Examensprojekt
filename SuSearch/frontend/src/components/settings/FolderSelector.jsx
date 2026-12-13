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
            className={`
                flex flex-col items-center text-center
                bg-background px-6 py-5 text-navy
                dark:bg-navy dark:text-background
                ${helpHighlight}
            `}
            aria-describedby={helpMode ? 'help-folder' : undefined}
        >
            <h2 className="mb-2 text-lg font-semibold">
                Projektmapp:
            </h2>

            <p className="mb-3 wrap-anywhere text-sm">
                {selectedFolder
                    ? `Vald mapp: ${selectedFolder}. Du kan när som helst byta mapp för att skanna om.`
                    : 'Du måste välja en mapp som skannas innan du kan använda programmet.'}
            </p>

            <button
                type="button"
                onClick={onSelectFolder}
                disabled={disabled}
                className="
                    inline-flex items-center gap-2
                    rounded-lg bg-primary px-4 py-2 text-white
                    transition-colors hover:bg-primary/80
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-primary
                    dark:focus-visible:outline-accent
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                "
            >
                <img
                    src="/images/read.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 object-contain brightness-0 invert"
                />

                <span>
                    {selectedFolder
                        ? 'Ändra mapp'
                        : 'Välj mapp och skanna'}
                </span>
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