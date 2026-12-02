import './KeywordFilter.css';

/**
 * Displays dynamically generated keyword checkboxes.
 */
export default function KeywordFilter({
  selectedKeywords = [],
  onChange,
  options = []
}) {
  return (
    <fieldset className="filter-group keyword-filter">
      <legend className="filter-group-title">
        Nyckelord
      </legend>

      {options.length === 0 ? (
        <p className="filter-empty-message">
          Inga nyckelord tillgängliga.
        </p>
      ) : (
        <div className="keyword-options">
          {options.map((keyword) => (
            <label
              className="filter-option"
              key={keyword}
            >
              <input
                className="filter-checkbox"
                type="checkbox"
                checked={selectedKeywords.includes(keyword)}
                onChange={() => onChange(keyword)}
              />

              <span className="filter-option-text">
                {keyword}
              </span>
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
}