import './HelpAccordion.css';

/**
 * Displays a collapsible help section with questions and answers.
 *
 * @param {Object} props        - Component properties.
 * @param {string} props.title  - Help section title.
 * @param {Array} props.items   - Questions and answers.
 */
export default function HelpAccordion({ title, items = [] }) {
    return (
        <section className="help-section" aria-label={title}>
            <details className="help-wrapper">
                <summary className="help-toggle">
                    {title}
                </summary>

                <div className="help-content">
                    {items.map(({ question, answer }) => (
                        <details
                            key={question}
                            className="help-item"
                        >
                            <summary>{question}</summary>
                            <div className="help-answer">
                                {answer}
                            </div>
                        </details>
                    ))}
                </div>
            </details>
        </section>
    );
}