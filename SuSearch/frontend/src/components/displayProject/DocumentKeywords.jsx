import { useState } from 'react';
import { classifyKeyword, keywordCategories } from './keywordCategories';

/**
 * Displays extracted keywords and keywords matching the search query.
 * Supports colour-coded category filtering and an expandable keyword list.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Selected document data.
 */
export default function DocumentKeywords({ project }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isExpanded, setIsExpanded] = useState(false);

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

  // Identify available categories and count their keywords.
  const availableCategories = Object.entries(keywordCategories)
    .map(([category, config]) => ({
      category,
      config,
      count: classifiedKeywords.filter((item) =>
        item.categories.includes(category)
      ).length
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => {
      // Display uncategorised keywords after the other categories.
      const aIsOther = a.config.label === 'Övriga taggar';
      const bIsOther = b.config.label === 'Övriga taggar';

      if (aIsOther !== bIsOther) {
        return aIsOther ? 1 : -1;
      }

      // Rank categories by keyword count and then alphabetically.
      return b.count - a.count ||
        a.config.label.localeCompare(b.config.label, 'sv');
    });

  // Filter keywords based on the selected category.
  const filteredKeywords = classifiedKeywords.filter((item) =>
    selectedCategory === 'all' ||
    item.categories.includes(selectedCategory)
  );

  // Select a category and expand the keyword list.
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setIsExpanded(true);
  };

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

        <div className="keyword-panel">

          {/* Display the heading, keyword count and expand button. */}
          <div className="keyword-panel-header">

            <div className="keyword-panel-heading">
              <h3 title="Nyckelord som automatiskt har identifierats i dokumentets innehåll.">
Identifierade nyckelord ({keywords.length})
              </h3>

             
               
            </div>

            {/* Keep category filters visible when the list is collapsed. */}
            {availableCategories.length > 0 && (
              <div className="keyword-category-filters">

                {/* Display categories ranked by keyword count. */}
                {availableCategories.map(({ category, config, count }) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selectedCategory === category}
                    onClick={() => handleCategoryChange(category)}
                    style={{
                      '--category-color':
                        config.color ?? 'var(--color-primary)',
                      '--category-text-color':
                        config.textColor ?? 'white'
                    }}
                  >
                    {config.label} ({count})
                  </button>
                ))}

                {/* Display the option to show all keywords last. */}
                <button
                  type="button"
                  aria-pressed={selectedCategory === 'all'}
                  onClick={() => handleCategoryChange('all')}
                  sstyle={{
                    '--category-color': 'white',
                    '--category-text-color': 'var(--color-primary)'
                  }}
                >
                  Visa Alla ({keywords.length})
                </button>

              </div>
            )}
          </div>

          {/* Display keywords belonging to the selected category. */}
          <div
            id="identified-keywords"
            className="keyword-panel-content"
            hidden={!isExpanded}
          >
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

        </div>
      </div>
    </section>
  );
}