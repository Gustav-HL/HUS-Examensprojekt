/**
 * Opens the folder management modal from the header.
 *
 * @param {Object} props - Component properties.
 * @param {Function} props.onToggleFolder - Opens the folder modal.
 */
export default function FolderToggle({ onToggleFolder }) {
    return (
        <button
            type="button"
            onClick={onToggleFolder}
            aria-haspopup="dialog"
            className="
                cursor-pointer whitespace-normal wrap-anywhere
                min-h-[44px] min-w-[44px]
                rounded-lg border border-primary
                bg-background px-3 py-2
                font-ui text-sm font-semibold text-primary
                transition-colors
                hover:bg-primary hover:text-white
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-primary

                dark:border-accent dark:bg-navy dark:text-accent
                dark:hover:bg-accent dark:hover:text-navy
                dark:focus-visible:outline-accent

                [:root[data-contrast=high]_&]:border-yellow-300
                [:root[data-contrast=high]_&]:bg-navy
                [:root[data-contrast=high]_&]:text-yellow-300
                [:root[data-contrast=high]_&]:text-xl
                [:root[data-contrast=high]_&]:hover:bg-yellow-300
                [:root[data-contrast=high]_&]:hover:text-navy
                [:root[data-contrast=high]_&]:focus-visible:outline-yellow-300

                motion-reduce:transition-none
            "
        >
            Vald mapp
        </button>
    );
}