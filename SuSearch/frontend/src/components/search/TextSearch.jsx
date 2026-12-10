
import './TextSearch.css';

export default function TextSearch({ value, onChange, loading = false }) {
    return (
            <textarea
                id="searchText"
                className="text-search-input"
                type="search"
                placeholder="Skriv din sökning här ..."
                aria-label="Sök efter projektdokument"
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
      
    );
}