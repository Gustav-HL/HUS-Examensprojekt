import './DocumentTypeFilter.css';

/**
 * Displays available document types as checkboxes.
 */
export default function DocumentTypeFilter({
  selectedDocumentTypes = [],
  onChange,
  options = []
}) {
  return (
    <fieldset className="filter-group document-type-filter">
      <legend className="filter-group-title">
        Dokumenttyp
      </legend>

      {options.length === 0 ? (
        <p className="filter-empty-message">
          Inga dokumenttyper tillgängliga.
        </p>
      ) : (
        <div className="document-type-options">
          {options.map((type) => (
            <label
              className="filter-option document-type-option"
              key={type}
            >
              <input
                className="filter-checkbox"
                type="checkbox"
                checked={selectedDocumentTypes.includes(type)}
                onChange={() => onChange(type)}
              />

              <span className="filter-option-text">
                {type}
              </span>

              <svg
                className="document-type-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
                <path d="M8 13h8" />
                <path d="M8 17h8" />
              </svg>
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
}