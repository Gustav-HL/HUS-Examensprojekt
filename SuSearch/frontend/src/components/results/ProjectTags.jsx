/**
 * Displays matching entities and keywords as individually styled tags
 * with distinct colors and responsive wrapping.
 *
 * @param {Object} props - Component properties.
 * @param {string[]} [props.entities=[]] - Matching named entities.
 * @param {string[]} [props.keywords=[]] - Matching keywords.
 * @returns {JSX.Element} The styled project tags section.
 */
export default function ProjectTags({ entities = [], keywords = [] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {entities.map((entity, index) => (
        <li
          key={`ner-${index}`}
          title={entity}
          className="max-w-full truncate rounded-md
                     border border-current/30 bg-blue-100 text-blue-800
                     px-1.5 py-0.5 text-xs leading-tight"
        >
          {entity}
        </li>
      ))}

      {keywords.map((keyword, index) => (
        <li
          key={`kw-${index}`}
          title={keyword}
          className="max-w-full truncate rounded-md
                     border border-current/30 bg-green-100 text-green-800
                     px-1.5 py-0.5 text-xs leading-tight"
        >
          {keyword}
        </li>
      ))}
    </ul>
  );
}