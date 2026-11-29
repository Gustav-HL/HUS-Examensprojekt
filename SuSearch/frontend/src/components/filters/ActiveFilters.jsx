import './ActiveFilters.css';

/**
 * Displays the number of active filters.
 *
 * @param {Object} props
 * @param {string} props.keyword - Selected keyword.
 * @param {string} props.documentType - Selected document type.
 */
export default function ActiveFilters({
  keyword,
  documentType
}) {
  const count = Number(Boolean(keyword)) +
                Number(Boolean(documentType));

  if (count === 0) {
    return null;
  }

  return (
    <span className="active-filters">
      {count} {count === 1 ? 'aktivt filter' : 'aktiva filter'}
    </span>
  );
}