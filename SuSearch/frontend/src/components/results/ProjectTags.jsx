import { classifyKeyword, keywordCategories } from '../displayProject/keywordCategories';
/**
 * Displays matching project terms as individually styled tags
 * with category-based colours and responsive wrapping.
 *
 * @param {Object} props - Component properties.
 * @param {string[]} [props.entities=[]] - Named entities to display.
 * @param {string[]} [props.keywords=[]] - Extracted keywords to display.
 * @returns {JSX.Element} The styled project tags section.
 */
export default function ProjectTags({ entities = [], keywords = [] }) {

  // Determine the keyword colour based on its categories.
  const getKeywordStyle = (categories) => {
    if (categories.length > 1) {
      return {
        '--keyword-color': 'var(--color-primary)'
      };
    }

    return {
      '--keyword-color':
        keywordCategories[categories[0]]?.color ??
        'var(--color-lightgray)'
    };
  };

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

      {keywords.map((keyword, index) => {
        const categories = classifyKeyword(keyword);

        return (
          <li
            key={`kw-${index}`}
            title={categories
              .map((category) => keywordCategories[category]?.label)
              .filter(Boolean)
              .join(', ') || keyword}
            style={getKeywordStyle(categories)}
            className="max-w-full truncate rounded-md
                       border px-1.5 py-0.5 text-xs leading-tight
                       text-navy dark:text-white"
          >
            {keyword}
          </li>
        );
      })}
    </ul>
  );
}
