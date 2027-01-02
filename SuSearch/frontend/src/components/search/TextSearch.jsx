import './TextSearch.css';

export default function TextSearch({ defaultValue = '' }) {
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
        }
    };

    return (
        <textarea
            id="searchText"
            name="query"
            className="text-search-input"
            placeholder="Skriv din sökning här det kan vara ett par ord eller kopiera in fullständig text..."
            aria-label="Sök efter projekt"
            defaultValue={defaultValue}
            onKeyDown={handleKeyDown}
        />
    );
}