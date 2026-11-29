import './KeywordFilter.css';

/**
 * Displays a dropdown with matched document keywords.
 *
 * @param {Object} props
 * @param {string} props.value - Selected keyword.
 * @param {Function} props.onChange - Updates the selected keyword.
 * @param {string[]} props.options - Available keywords.
 */
export default function KeywordFilter({
  value,
  onChange,
  options = []
}) {
  return (
    <div className="filter-field area-filter">
      <label htmlFor="keywordFilter">Nyckelord</label>

      <select
        id="keywordFilter"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={options.length === 0}
      >
        <option value="">Alla nyckelord</option>

        {options.map((keyword) => (
          <option key={keyword} value={keyword}>
            {keyword}
          </option>
        ))}
      </select>
    </div>
  );
}