/**
 * Displays the extracted keywords and also keywords matching the search query.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Selected document data.
 */
// Extract keywords and rank them by YAKE score.
export default function DocumentKeywords({ project }) {
  const keywords = [...new Set(
    [...(project.keywords ?? [])]
      .sort((a, b) => (a.score ?? Infinity) - (b.score ?? Infinity))
      .map((item) => item.keyword)
      .filter(Boolean)
  )];
 // Extract document keywords that match the search query and removes dubl and empty ones
  const matchedKeywords = [...new Set(
    (project.matched_keywords ?? [])
      .map((item) => item.document_keyword)
      .filter(Boolean)
  )];

    return (
    <section className="document-keywords">
        <h2>Dokumentets taggar</h2>
        {/* Display the matching keyword section only when matches exist. */}
      {matchedKeywords.length > 0 && (
        <div className="keyword-section">
            <h3 title="Nyckelord i dokumentet som matchar din sökning.">
                Matchar din sökning
                </h3>

          <ul className="document-keyword-list">
            {matchedKeywords.map((keyword) => (
              <li key={keyword}>{keyword}</li>
            ))}
          </ul>
        </div>
      )}
       {/* Display automatically extracted document keywords. */}
      <div className="keyword-section">
        <h3 title="Nyckelord som automatiskt har identifierats i dokumentets innehåll.">
            Identifierade taggar
            </h3>
        {keywords.length > 0 ? (
          <ul className="document-keyword-list">
            {keywords.map((keyword) => (
              <li key={keyword}>{keyword}</li>
            ))}
          </ul>
        ) : (
          <p>Inga extraherade taggar.</p>
        )}
      </div>
    </section>
  );
}