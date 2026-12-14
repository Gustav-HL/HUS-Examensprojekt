
import './TextSearch.css';

export default function TextSearch({ value, onChange, loading = false }) {
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
        }
    };

    return (
        <textarea
            id="searchText"
            className="text-search-input"
            type="search"
            placeholder="Skriv din sökning här det kan vara ett par ord eller kopiera in fullständig text..."
            aria-label="Sök efter projekt"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
        />

    );
}