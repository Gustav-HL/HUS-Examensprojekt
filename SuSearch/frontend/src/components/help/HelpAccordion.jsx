import './HelpAccordion.css';

/**
 * Displays a collapsible help section with questions,
 * answers and optional nested questions.
 */
export default function HelpAccordion({ title, items = [] }) {
    return (
        <section className="help-section" aria-label={title}>
            <details className="help-wrapper">
                <summary className="help-toggle">{title}</summary>

                <div className="help-content">
                    {items.map(({ question, answer, subItems }) => (
                        <details key={question} className="help-item">
                            <summary>{question}</summary>

                            <div className="help-answer">
                                {answer}

                                {/* Display optional nested questions. */}
                                {subItems?.length > 0 && (
                                    <div className="help-subitems">
                                        {subItems.map((item) => (
                                            <details
                                                key={item.question}
                                                className="help-item help-subitem"
                                            >
                                                <summary>{item.question}</summary>

                                                <div className="help-answer">
                                                    {item.answer}
                                                </div>
                                            </details>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </details>
                    ))}
                </div>
            </details>
        </section>
    );
}