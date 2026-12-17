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
          className="result-tag max-w-full truncate rounded-sm
                     border border-primary/30 bg-primary/10 text-primary
                     dark:border-accent/40 dark:bg-accent/15 dark:text-accent
                     px-1.5 py-0.5 text-xs leading-tight font-bold"
        >
          {entity}
        </li>
      ))}

      {keywords.map((keyword, index) => (
        <li
          key={`kw-${index}`}
          title={keyword}
          className="result-tag max-w-full truncate rounded-sm
                     border border-emerald-600/30 bg-emerald-600/10 text-emerald-600
                     dark:border-emerald-400/40 dark:bg-emerald-400/15 dark:text-emerald-300
                     px-1.5 py-0.5 text-xs leading-tight font-bold"
        >
          {keyword}
        </li>
      ))}
    </ul>
  );
}