/**
 * Displays extracted document keywords and keywords
 * matching the current search query.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Selected document.
 */
export default function DocumentKeywords({ project }) {

    // Extracted document keywords.
    const keywords = [
        ...new Set(
            (project?.keywords ?? [])
                .map((item) => item.keyword)
                .filter(Boolean)
        )
    ];

    // Keywords matching the current search.
    const matchedKeywords = [
        ...new Set(
            (project?.matched_keywords ?? [])
                .map((item) => item.document_keyword)
                .filter(Boolean)
        )
    ];
