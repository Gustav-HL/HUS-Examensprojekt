/**
 * Displays matching project terms as individually styled tags
 * with a descriptive label and responsive wrapping.
 * @param {Object} props - Component properties.
 * @param {string[]} [props.tags=[]] - The list of matching terms to display.
 * @returns {JSX.Element} The styled project tags section.
 */
export default function ProjectTags({ tags = [] }) {
    return (
        <div className="w-full min-w-0">
            <p className="mb-1 text-xs font-medium">
                Matchande termer
            </p>

            <ul className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                    <li
                        key={index}
                        title={tag}
                        className="max-w-full truncate rounded-md
                                   border border-current/30
                                   px-1.5 py-0.5 text-xs leading-tight"
                    >
                        {tag}
                    </li>
                ))}
            </ul>
        </div>
    );
}