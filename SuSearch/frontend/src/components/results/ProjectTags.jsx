import {
  classifyKeyword,
  keywordCategories
} from '../displayProject/keywordCategories';

/**
 * Displays matching project terms as individually styled tags
 * with a descriptive label and responsive wrapping.
 * @param {Object} props - Component properties.
 * @param {string[]} [props.entities=[]] - Matching named entities.
 * @param {string[]} [props.keywords=[]] - Extracted document keywords.
 * @returns {JSX.Element} The styled project tags section.
 */

export default function ProjectTags({ entities = [], keywords = [] }) {

const getKeywordStyle = (keyword) => {
  const categories = classifyKeyword(keyword);

  const config = keywordCategories[categories[0]];

  return {
    '--keyword-color': categories.length > 1
      ? 'var(--color-primary)'
      : config?.color ?? 'var(--color-lightgray)',

    '--keyword-text-color': categories.length > 1
      ? 'white'
      : config?.textColor ?? 'var(--color-navy)'
  };
};

  return (
    <ul className="flex flex-wrap gap-2">
      {entities.map((entity, index) => (
        <li
          key={`ner-${index}`}
          title={entity}
          style={getKeywordStyle(entity)}
          className="result-tag max-w-full truncate rounded-sm
                     border border-(--keyword-color)/5
                                bg-(--keyword-color)
 text-(--keyword-text-color)
                     text-(--keyword-color)
                     px-1.5 py-0.5 text-xs leading-tight font-bold"
        >
          {entity}
        </li>
      ))}
      {keywords.map((keyword, index) => (
        <li
          key={`kw-${index}`}
          title={keyword}
          style={getKeywordStyle(keyword)}
          className="result-tag max-w-full truncate rounded-sm
                     border border-(--keyword-color)/5
                                bg-(--keyword-color)
 text-(--keyword-text-color)
                     text-(--keyword-color)
                     px-1.5 py-0.5 text-xs leading-tight font-bold"
        >
          {keyword}
        </li>
      ))}
    </ul>
  );
}