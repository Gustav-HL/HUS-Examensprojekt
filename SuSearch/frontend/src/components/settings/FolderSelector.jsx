/**
 * Displays the selected folder and allows users
 * to choose or change the folder for scanning.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.selectedFolder - Currently selected folder path.
 * @param {Function} props.onSelectFolder - Handles folder selection.
 * @param {boolean} [props.disabled=false] - Disables folder selection.
 */
export default function FolderSelector({
    selectedFolder,
    onSelectFolder,
    disabled = false
}) {
    return (
        <section className="
            bg-background px-6 py-5 text-navy
            dark:bg-navy dark:text-background
        ">
            <h2 className="mb-2 text-lg font-semibold">
                Projektmapp
            </h2>

            <p className="mb-3 break-all text-sm">
                {selectedFolder || "Ingen mapp vald."}
            </p>

            <button
                type="button"
                onClick={onSelectFolder}
                disabled={disabled}
                className="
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
                {selectedFolder ? "Ändra mapp" : "Välj mapp"}
            </button>
        </section>
    );
}