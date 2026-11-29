import './DocumentTypeFilter.css';

/**
 * Displays a dropdown for filtering results by document type.
 *
 * @param {Object} props
 * @param {string} props.value - Selected document type.
 * @param {Function} props.onChange - Updates the selected type.
 * @param {string[]} props.options - Available document types.
 */
export default function DocumentTypeFilter({
  value,
  onChange,
  options = []
}) {
  return (
    <div className="filter-field method-filter">
      <label htmlFor="documentTypeFilter">Dokumenttyp</label>

      <select
        id="documentTypeFilter"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={options.length === 0}
      >
        <option value="">Alla dokumenttyper</option>

        {options.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
}