import { useState } from 'react';
import { classifyKeyword, keywordCategories } from './keywordCategories';
/**
 * Displays extracted keywords and keywords matching the search query.
 * Supports colour-coded category filtering, an expandable keyword list
 * and explanatory information about keyword classification.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Selected document data.
 */
export default function DocumentKeywords({ project }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showKeywordInfo, setShowKeywordInfo] = useState(false);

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

  /**
   * Selects a category and expands the keyword list.
   * Clicking the currently selected category collapses the list.
   *
   * @param {string} category - Selected keyword category.
   */
  const handleCategoryChange = (category) => {
    if (selectedCategory === category && isExpanded) {
      setIsExpanded(false);
    } else {
      setSelectedCategory(category);
      setIsExpanded(true);
    }
  };
  /**
   * Returns styling for a keyword based on its categories.
   * Multi-category keywords use the primary colour under "Visa alla".
   * When a category is selected, its colour is used instead.
   *
   * @param {string[]} categories - Categories associated with the keyword.
   * @param {string} activeCategory - Currently selected category.
   * @returns {Object} CSS custom property containing the keyword colour.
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
          {/* Display the heading, keyword count and information button. */}
          <div className="keyword-panel-header">
            <div className="keyword-panel-heading">
              <h3>
                Identifierade nyckelord ({keywords.length})
              </h3>
              {/* Provide information about keyword classification and filtering. */}
              <div className="keyword-info">
                <button
                  type="button"
                  className="keyword-info-button"
                  aria-label="Information om identifierade nyckelord"
                  aria-expanded={showKeywordInfo}
                  aria-controls="keyword-information"
                  onClick={() =>
                    setShowKeywordInfo((previous) => !previous)
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      setShowKeywordInfo(false);
                    }
                  }}
                >
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9.529 9.988a2.502 2.502 0 1 1 5 .191A2.441 2.441 0 0 1 12 12.582V14m-.01 3.008H12M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                </button>
                {/* Display explanatory information when requested. */}
                <div
                  id="keyword-information"
                  className="keyword-info-popover"
                  hidden={!showKeywordInfo}
                >
                  <h4>Om identifierade nyckelord</h4>
                  <p>
                    Nyckelorden har automatiskt extraherats från
                    dokumentets innehåll och grupperats i kategorier
                    för att ge en överblick över dokumentets innehåll.
                  </p>
                  <p>
                    Klicka på en kategori för att visa tillhörande
                    nyckelord. Klicka på samma kategori igen för
                    att dölja dem.
                  </p>
                  <p>
                    Siffran inom parentes anger antalet nyckelord
                    i respektive kategori. Ett nyckelord kan
                    tillhöra flera kategorier.
                  </p>
                  <p>
                    Välj Visa alla för att se samtliga identifierade
                    nyckelord, oavsett kategori.
                  </p>
                </div>
              </div>
            </div>
            {/* Keep category filters visible when the list is collapsed. */}
            {availableCategories.length > 0 && (
              <div className="keyword-category-filters">
                {/* Display categories ranked by keyword count. */}
                {availableCategories.map(({ category, config, count }) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={
                      isExpanded && selectedCategory === category
                    }
                    aria-controls="identified-keywords"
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
                  aria-pressed={
                    isExpanded && selectedCategory === 'all'
                  }
                  aria-controls="identified-keywords"
                  onClick={() => handleCategoryChange('all')}
                  style={{
                    '--category-color': 'white',
                    '--category-text-color': 'var(--color-primary)'
                  }}
                >
                  Visa alla ({keywords.length})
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