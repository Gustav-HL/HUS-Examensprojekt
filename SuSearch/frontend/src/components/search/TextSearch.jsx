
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
                placeholder="Skriv ett sökord eller hela meningar..."
                aria-label="Sök i projektdokument"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={handleKeyDown}
            />
      
    );
}