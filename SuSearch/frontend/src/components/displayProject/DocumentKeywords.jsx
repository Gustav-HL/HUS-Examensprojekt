
import { useState } from 'react';
import { classifyKeyword, keywordCategories } from './keywordCategories';

/**
 * Displays extracted keywords and keywords matching the search query.
 * Supports colour-coded category filtering of extracted keywords.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Selected document data.
 */
export default function DocumentKeywords({ project }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Extract keywords, rank them by YAKE score and remove duplicates.
  const keywords = [...new Set(
    [...(project.keywords ?? [])]
      .sort((a, b) => (a.score ?? Infinity) - (b.score ?? Infinity))
      .map((item) => item.keyword)
      .filter(Boolean)
  )];

  // Extract matching document keywords and remove duplicates.
  const matchedKeywords = [...new Set(
    (project.matched_keywords ?? [])
      .map((item) => item.document_keyword)
      .filter(Boolean)
  )];

  // Classify each extracted keyword.
  const classifiedKeywords = keywords.map((keyword) => ({
    keyword,
    categories: classifyKeyword(keyword)
  }));

  // Classify matching search keywords as well.
  const classifiedMatchedKeywords = matchedKeywords.map((keyword) => ({
    keyword,
    categories: classifyKeyword(keyword)
  }));

  // Identify categories represented in the current document.
  const availableCategories = Object.entries(keywordCategories)
    .filter(([category]) =>
      classifiedKeywords.some((item) =>
        item.categories.includes(category)
      )
    );

  // Filter keywords based on the selected category.
  const filteredKeywords = classifiedKeywords.filter((item) =>
    selectedCategory === 'all' ||
    item.categories.includes(selectedCategory)
  );

  /**
   * Returns styling for a keyword based on its categories.
   * Multi-category keywords are blue under "Alla".
   * When a category is selected, its colour is used instead.
   */
  const getKeywordStyle = (categories, activeCategory = 'all') => {
    // Use blue for keywords belonging to multiple categories.
    if (activeCategory === 'all' && categories.length > 1) {
      return {
        '--keyword-color': 'var(--color-primary)'
      };
    }

    // Use the selected category or the keyword's only category.
    const category = activeCategory === 'all'
      ? categories[0]
      : activeCategory;

    return {
      '--keyword-color':
        keywordCategories[category]?.color ??
        'var(--color-lightgray)'
    };
  };

  // Get the display names of all matching categories.
  const getCategoryTitle = (categories) =>
    categories
      .map((category) => keywordCategories[category]?.label)
      .filter(Boolean)
      .join(', ');

  return (
    <section className="document-keywords">
      <h2>Dokumentets taggar</h2>

      {/* Display matching keywords only when matches exist. */}
      {classifiedMatchedKeywords.length > 0 && (
        <div className="keyword-section">
          <h3 title="Nyckelord i dokumentet som matchar din sökning.">
            Matchar din sökning
          </h3>

          <ul className="document-keyword-list">
            {classifiedMatchedKeywords.map(({ keyword, categories }) => (
              <li
                key={keyword}
                style={getKeywordStyle(categories)}
                title={getCategoryTitle(categories)}
              >
                {keyword}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Display automatically extracted document keywords. */}
      <div className="keyword-section">
        <h3 title="Nyckelord som automatiskt har identifierats i dokumentets innehåll.">
          Identifierade taggar
        </h3>

        {/* Display colour-coded filters for available categories. */}
        {availableCategories.length > 0 && (
          <div className="keyword-category-filters">
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              style={{
                '--category-color': 'var(--color-primary)',
                '--category-text-color': 'white'
              }}
            >
              Alla ({keywords.length})
            </button>

            {availableCategories.map(([category, config]) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  '--category-color':
                    config.color ?? 'var(--color-primary)',
                  '--category-text-color':
                    config.textColor ?? 'white'
                }}
              >
                {config.label} ({
                  classifiedKeywords.filter((item) =>
                    item.categories.includes(category)
                  ).length
                })
              </button>
            ))}
          </div>
        )}

        {/* Display colour-coded keywords belonging to the selected category. */}
        {filteredKeywords.length > 0 ? (
          <ul className="document-keyword-list">
            {filteredKeywords.map(({ keyword, categories }) => (
              <li
                key={keyword}
                style={getKeywordStyle(categories, selectedCategory)}
                title={getCategoryTitle(categories)}
              >
                {keyword}
              </li>
            ))}
          </ul>
        ) : (
          <p>Inga taggar att visa.</p>
        )}
      </div>
    </section>
  );
}
