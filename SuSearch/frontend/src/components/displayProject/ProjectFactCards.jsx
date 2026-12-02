
import HelpBox from '../help/HelpBox';
import { projectHelpTexts } from '../help/HelpTexts';
import './ProjectFactCards.css';
/**
 * Displays reusable fact cards with key project information.
 * Handles missing information and supports multiple values.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Project data to display.
 * @param {string} [props.helpHighlight=''] - Contextual help highlight classes.
 * @param {boolean} [props.helpMode=false] - Indicates if contextual help is active.
* */

export default function ProjectFactCards({ 
  project = {},
  helpMode = false,
  helpHighlight = '' 
}) {

  /**
   * Formats project information for display.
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

    if (value === null || value === undefined || value === '') {
      return 'Information saknas';
    }

    return String(value);
  };

  // Project facts to display.
// Project facts and their contextual help configurations.
const facts = [
    {
        label: 'Tidsperiod',
        value: project.period ?? project.duration,
        helpId: 'help-period',
        helpText: projectHelpTexts.period,
        position: 'right'
    },
    {
        label: 'Område',
        value: project.area ?? project.areas,
        helpId: 'help-area',
        helpText: projectHelpTexts.area,
        position: 'left'
    },
    {
        label: 'Samarbetspartners',
        value: project.partners ?? project.collaborationPartners,
        helpId: 'help-partners',
        helpText: projectHelpTexts.partners,
        position: 'right'
    }
];

  return (
    <section
      className="project-fact-cards"
      aria-label="Projektfakta"
    >
      {facts.map((fact) => (
        <div
          className="project-fact-card"
          key={fact.label}
        >
          {/* Displays contextual help for each project fact label. */}
<div className={`relative w-fit ${helpMode ? 'z-50' : ''}`}>
    <h3
        className={`project-fact-label ${helpHighlight}`}
        aria-describedby={helpMode ? fact.helpId : undefined}
    >
        {fact.label}
    </h3>

    {helpMode && (
        <HelpBox
            id={fact.helpId}
            position={fact.position}
        >
            {fact.helpText}
        </HelpBox>
    )}
</div>
          <p className="project-fact-value">
            {formatValue(fact.value)}
          </p>
        </div>
      ))}
    </section>
  );
}
