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
              <button
                type="button"
                className={`filter-option ${isDisabled ? 'disabled-filter' : ''}`}
                key={keyword}
                title={isDisabled
                  ? 'Klicka för att visa igen'
                  : 'Dubbelklicka för att exkludera sökträffar'}
                aria-pressed={selectedKeywords.includes(keyword) || isDisabled}
                aria-label={`${keyword}${isDisabled ? ', exkluderad' : ''}`}
                onClick={(event) => {
                  if (event.detail <= 1) {
                    if (isDisabled) {
                      onDisable(keyword);
                    } else {
                      onChange(keyword);
                    }
                  }
                }}
                onDoubleClick={() => onDisable(keyword)}
                onKeyDown={(event) => {
                  if (event.shiftKey && event.key === 'Enter') {
                    event.preventDefault();
                    onDisable(keyword);
                  }
                }}
              >
                <span
                  className={`filter-checkbox ${selectedKeywords.includes(keyword) ? 'filter-checked' : ''}`}
                  aria-hidden="true"
                />

                <span className="filter-option-text">
                  {keyword}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </fieldset>
  );
}