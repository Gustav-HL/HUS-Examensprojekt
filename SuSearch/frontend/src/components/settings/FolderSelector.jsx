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
        <section className="folder-selector">
            <h2>
                {selectedFolder ? "Aktuell sökmapp" : "Välj sökmapp"}
            </h2>

            <p>
                {selectedFolder
                    ? "Du kan när som helst byta sökmapp för att söka bland andra dokument."
                    : "Välj en mapp med dokument som du vill kunna söka i."}
            </p>

            <button
                type="button"
                className="btn btn-primary"
                onClick={onSelectFolder}
                disabled={disabled}
                title={selectedFolder ? "Byt sökmapp" : "Välj sökmapp"}
            >
                <img
                    src="/images/read.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 object-contain brightness-0 invert"
                />

                <span>
                    {selectedFolder ? "Byt sökmapp" : "Välj sökmapp"}
                </span>
            </button>
        </section>
    );
}