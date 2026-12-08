import { useState } from 'react';
import './ProjectFactCards.css';

/**
 * Displays reusable fact cards with document information.
 * Handles missing information and supports expandable entity lists.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Project data to display.
 */
export default function ProjectFactCards({ project = {} }) {

  const [showAllEntities, setShowAllEntities] = useState(false);
  const entityLimit = 10;

  /**
   * Formats document information for display.
   * Returns a fallback when information is missing.
   *
   * @param {*} value - Document information to format.
   * @returns {string} Formatted document information.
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
   * Removes empty values and duplicate entity names.
   *
   * @param {Array} entities - Identified document entities.
   * @returns {Array<string>} Unique entity names.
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
   *
   * @param {string} date - Document creation date.
   * @returns {string|null} Creation year or null.
   */
  const formatYear = (date) => {
    if (!date) {
      return null;
    }

    const match = String(date).match(/^\d{4}/);

    return match ? match[0] : null;
  };

  // Extract unique entities and limit the initial display.
  const entities = formatEntities(project.entities);

  const visibleEntities = showAllEntities
    ? entities
    : entities.slice(0, entityLimit);

  // Document facts to display.
  const facts = [
    {
      label: 'Dokumentets författare',
      value: project.author
    },
    {
      label: 'Identifierade entiteter',
      value: visibleEntities,
      expandable: entities.length > entityLimit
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

          <p
            className="project-fact-value"
            id={fact.expandable ? 'project-entities' : undefined}
          >
            {formatValue(fact.value)}
            {fact.expandable && !showAllEntities && '...'}
          </p>

          {fact.expandable && (
            <button
              type="button"
              className="entity-toggle"
              aria-expanded={showAllEntities}
              aria-controls="project-entities"
              onClick={() =>
                setShowAllEntities((previous) => !previous)
              }
            >
              {showAllEntities
                ? 'Visa färre'
                : `Visa alla (${entities.length})`}
            </button>
          )}
        </div>
      ))}
    </section>
  );
}