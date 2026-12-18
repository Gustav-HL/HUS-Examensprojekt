import {
  classifyKeyword,
  keywordCategories
} from '../displayProject/keywordCategories';

/**
 * Displays project keywords and named entities as
 * colour-coded tags with responsive wrapping.
 *
 * Uses the shared keyword classification system to maintain
 * consistent category colours across the application.
 *
 * @param {Object} props - Component properties.
 * @param {string[]} [props.entities=[]] - Matching named entities.
 * @param {string[]} [props.keywords=[]] - Extracted document keywords.
 * @returns {JSX.Element} The styled project tags section.
 */
export default function ProjectTags({ entities = [], keywords = [] }) {

  /**
   * Determines the colour of a tag based on its classification.
   * Keywords belonging to multiple categories use the primary colour.
   * Keywords without a category colour use light grey as a fallback.
   *
   * @param {string} keyword - The term to classify.
   * @returns {Object} CSS custom property containing the keyword colour.
   */
  const getKeywordStyle = (keyword) => {
    // Identify all categories associated with the keyword.
    const categories = classifyKeyword(keyword);

    // Use the category colour or primary colour for multiple categories.
    return {
      '--keyword-color': categories.length > 1
        ? 'var(--color-primary)'
        : keywordCategories[categories[0]]?.color
          ?? 'var(--color-lightgray)'
    };
  };

  return (
    <ul className="flex flex-wrap gap-2">

      {/* Display matching named entities using category colours. */}
        {entities.map((entity, index) => (
        <li
          key={`ner-${index}`}
          title={entity}
          style={getKeywordStyle(entity)}
          className="result-tag max-w-full truncate rounded-md
                    border border-(--keyword-color)/50
                    bg-(--keyword-color)/30
                    text-navy dark:text-white
                    px-2 py-1 text-xs font-medium
                    [:root[data-contrast=high]_&]:bg-navy
                    [:root[data-contrast=high]_&]:text-yellow
                    [:root[data-contrast=high]_&]:border-yellow
                    [:root[data-contrast=high]_&]:text-lg
                    [:root[data-contrast=high]_&]:font-semibold
                    [:root[data-contrast=high]_&]:leading-relaxed
                    [:root[data-contrast=high]_&]:whitespace-normal
                    [:root[data-contrast=high]_&]:overflow-visible
                    [:root[data-contrast=high]_&]:wrap-anywhere"
        >
          {entity}
        </li>
      ))}

      {/* Display automatically extracted document keywords. */}
      {keywords.map((keyword, index) => (
        <li
          key={`kw-${index}`}
          title={keyword}
          style={getKeywordStyle(keyword)}
          className="result-tag max-w-full truncate rounded-md
                    border border-(--keyword-color)/50
                    bg-(--keyword-color)/30
                    text-navy dark:text-white
                    px-2 py-1 text-xs font-medium
                    [:root[data-contrast=high]_&]:bg-navy
                    [:root[data-contrast=high]_&]:text-yellow
                    [:root[data-contrast=high]_&]:border-yellow
                    [:root[data-contrast=high]_&]:text-lg
                    [:root[data-contrast=high]_&]:font-semibold
                    [:root[data-contrast=high]_&]:leading-relaxed
                    [:root[data-contrast=high]_&]:whitespace-normal
                    [:root[data-contrast=high]_&]:overflow-visible
                    [:root[data-contrast=high]_&]:wrap-anywhere"
        >
          {keyword} 
        </li>
      ))}
    </ul>
  );
}