/**
 * Displays the chosen search folder, lets the user pick which of its
 * subfolders should be scanned (checkboxes) and starts the scan.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.activeFolder - Folder that will be scanned (new or saved).
 * @param {string[]} props.folders - Names of the subfolders in activeFolder.
 * @param {string[]} props.excludedFolders - Names of subfolders that are NOT checked.
 * @param {Function} props.onSelectFolder - Opens the folder dialog.
 * @param {Function} props.onToggleFolder - Checks/unchecks one subfolder (name).
 * @param {Function} props.onToggleAllFolders - Checks/unchecks all subfolders.
 * @param {Function} props.onScan - Starts the scan.
 * @param {boolean} [props.disabled=false] - Disables folder selection.
 */
export default function FolderSelector({
    activeFolder,
    folders = [],
    excludedFolders = [],
    onSelectFolder,
    onToggleFolder,
    onToggleAllFolders,
    onScan,
    disabled = false
}) {
    const checkedCount = folders.length - excludedFolders.filter((name) => folders.includes(name)).length;
    const allChecked = folders.length > 0 && checkedCount === folders.length;

    return (
        <section className="
            flex flex-col items-center text-center
            bg-background px-6 py-5 text-navy
            dark:bg-navy dark:text-background
        ">
            <h2 className="mb-2 text-lg font-semibold">
                {activeFolder ? "Aktuell sökmapp" : "Välj sökmapp"}
            </h2>

            <p className="mb-3 break-words text-sm">
                {activeFolder
                    ? activeFolder
                    : "Välj en mapp med dokument som du vill kunna söka i."}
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
                    {activeFolder ? "Byt sökmapp" : "Välj sökmapp"}
                </span>
            </button>

            {activeFolder && (
                <div className="mt-5 w-full text-left">
                    {folders.length > 0 ? (
                        <fieldset>
                            <legend className="mb-2 text-sm font-semibold">
                                Välj vilka mappar som ska skannas
                            </legend>

                            <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                                <span>{checkedCount} av {folders.length} mappar valda</span>
                                <button
                                    type="button"
                                    onClick={onToggleAllFolders}
                                    className="!bg-transparent !px-0 !py-0 !text-primary underline hover:!bg-transparent dark:!text-accent"
                                >
                                    {allChecked ? "Avmarkera alla" : "Markera alla"}
                                </button>
                            </div>

                            <ul className="max-h-48 overflow-y-auto rounded-lg border border-lightgray p-2">
                                {folders.map((name) => (
                                    <li key={name}>
                                        <label className="flex cursor-pointer items-center gap-3 rounded px-2 py-1.5 text-sm hover:bg-lightgray/20">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 shrink-0 accent-primary"
                                                checked={!excludedFolders.includes(name)}
                                                onChange={() => onToggleFolder(name)}
                                            />
                                            <span className="break-all">{name}</span>
                                        </label>
                                    </li>
                                ))}
                            </ul>
                        </fieldset>
                    ) : (
                        <p className="text-sm">
                            Inga undermappar hittades. Filerna i mappen skannas ändå.
                        </p>
                    )}

                    <div className="mt-4 flex justify-center">
                        <button
                            type="button"
                            onClick={onScan}
                            disabled={disabled}
                            className="
                                rounded-lg bg-primary px-4 py-2 text-white
                                transition-colors hover:bg-primary/80
                                disabled:cursor-not-allowed disabled:opacity-50
                            "
                        >
                            Skanna valda mappar
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
