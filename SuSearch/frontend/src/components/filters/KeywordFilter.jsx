import './KeywordFilter.css';

/**
 * Displays dynamically generated filter options.
 */
export default function KeywordFilter({
  title = 'Nyckelord',
  selectedKeywords = [],
  disabledFilters = [],
  onChange,
  onDisable,
  options = []
}) {
  return (
    <fieldset className="filter-group keyword-filter">
      <legend className="filter-group-title">
        {title}
      </legend>

      {options.length === 0 ? (
        <p className="filter-empty-message">
          Inga alternativ tillgängliga.
        </p>
      ) : (
        <div className="keyword-options">
          {options.map((keyword) => {
            const isDisabled = disabledFilters.includes(keyword);

            return (
              <div
                className={`filter-option ${isDisabled ? 'disabled-filter' : ''}`}
                key={keyword}
              >
                <label className="keyword-label">
                  <input
                    className="filter-checkbox"
                    type="checkbox"
                    checked={selectedKeywords.includes(keyword)}
                    disabled={isDisabled}
                    onChange={() => onChange(keyword)}
                    aria-label={`Visa dokument som matchar ${keyword}`}
                  />

                  <span className="filter-option-text">
                    {keyword}
                  </span>
                </label>

                <button
                  className="disable-filter-button"
                  type="button"
                  onClick={() => onDisable(keyword)}
                  title={
                    isDisabled
                      ? `Sluta dölja dokument som matchar ${keyword}`
                      : `Dölj dokument som matchar ${keyword}`
                  }
                  aria-label={
                    isDisabled
                      ? `Sluta dölja dokument som matchar ${keyword}`
                      : `Dölj dokument som matchar ${keyword}`
                  }
                  aria-pressed={isDisabled}
                >
                  {isDisabled ? '↶' : '×'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </fieldset>
  );
}