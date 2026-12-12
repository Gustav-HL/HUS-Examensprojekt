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

   <section className="document-keywords">
     <h2>Nyckelord</h2>


     <div className="keyword-section">
       <h3>Matchande nyckelord</h3>


       {matchedKeywords.length > 0 ? (
         <ul className="document-keyword-list">
           {matchedKeywords.map((keyword) => (
             <li key={keyword}>{keyword}</li>
           ))}
         </ul>
       ) : (
         <p>Inga matchande nyckelord.</p>
       )}
     </div>


     <div className="keyword-section">
       <h3>Extraherade nyckelord</h3>


       {keywords.length > 0 ? (
         <ul className="document-keyword-list">
           {keywords.map((keyword) => (
             <li key={keyword}>{keyword}</li>
           ))}
         </ul>
       ) : (
         <p>Inga extraherade nyckelord.</p>
       )}
     </div>
   </section>
 );
}

