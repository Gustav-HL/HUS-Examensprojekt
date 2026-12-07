import './ProjectFactCards.css';

/**
 * Displays reusable fact cards with document information.
 * Handles missing information and supports multiple values.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Project data to display.
 */
export default function ProjectFactCards({ project = {} }) {

  /**
   * Formats document information for display.
   * Returns a fallback when information is missing.
   */
  const formatValue = (value) => {
    if (Array.isArray(value)) {
      const items = value.filter(
        (item) => item != null && String(item).trim() !== ''
      );

      return items.length > 0
        ? items.join(', ')
        : 'Information saknas';
    }

    if (value == null || String(value).trim() === '') {
      return 'Information saknas';
    }

    return String(value);
  };

  /**
   * Extracts unique entity names from document chunks.
   */
  const formatEntities = (entities = []) => {
    if (!Array.isArray(entities)) {
      return [];
    }

    return [...new Set(
      entities
        .flat()
        .map((entity) =>
          typeof entity === 'string' ? entity : entity?.word
        )
        .filter((word) => typeof word === 'string')
        .map((word) => word.trim())
        .filter(Boolean)
    )];
  };

  /**
   * Extracts the creation year from document metadata.
   */
  const formatYear = (date) => {
    if (!date) {
      return null;
    }

    const match = String(date).match(/^\d{4}/);

    return match ? match[0] : null;
  };

  // Document facts to display.
  const facts = [
    {
      label: 'Dokumentets författare',
      value: project.author
    },
    {
      label: 'Identifierade entiteter',
      value: formatEntities(project.entities)
    },
    {
      label: 'Dokumentets skapelseår',
      value: formatYear(project.creation_date)
    }
  ];

  return (
    <section
      className="project-fact-cards"
      aria-label="Dokumentinformation"
    >
      {facts.map((fact) => (
        <div
          className="project-fact-card"
          key={fact.label}
        >
          <h3 className="project-fact-label">
            {fact.label}
          </h3>

          <p className="project-fact-value">
            {formatValue(fact.value)}
          </p>
        </div>
      ))}
    </section>
  );
}