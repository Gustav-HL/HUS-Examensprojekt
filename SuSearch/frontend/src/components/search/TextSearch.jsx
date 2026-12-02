import './TextSearch.css';

export default function TextSearch({ 
    value, 
    onChange, 
    loading = false,
    helpHighlight = '' // Applies highlight classes to selected elements.
 }) {
    return (
             <textarea
            id="searchText"
            className={`text-search-input ${helpHighlight} ${
                helpHighlight ? 'bg-white! dark:bg-navy!' : ''
            }`}
            placeholder="Skriv din sökning här ..."
            aria-label="Sök efter projekt"
            value={value}
            onChange={(event) => onChange(event.target.value)}
        />
    );
}