import HelpBox from '../help/HelpBox';
import { searchHelpTexts } from '../help/HelpTexts';
import './TextSearch.css';

export default function TextSearch({
    value,
    onChange,
    loading = false,
    helpMode = false,
    helpHighlight = ''
}) {
    // Submit the search when Enter is pressed.
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();

            if (!loading) {
                event.currentTarget.form?.requestSubmit();
            }
        }
    };

    return (
        <div className={`relative flex-1 min-w-0 ${helpMode ? 'z-50' : ''}`}>
            <textarea
                id="searchText"
                className={`text-search-input ${helpHighlight} ${
                    helpHighlight ? 'bg-white! dark:bg-navy!' : ''
                }`}
                placeholder="Skriv din sökning här det kan vara ett par ord eller kopiera in fullständig text..."
                aria-label="Sök efter projekt"
                aria-describedby={
                    helpMode ? 'help-searchInput' : undefined
                }
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={handleKeyDown}
            />

            {/* Display contextual help when help mode is active. */}
            {helpMode && (
                <HelpBox
                    id="help-searchInput"
                    inFlow
                    align="start"
                >
                    {searchHelpTexts.searchInput}
                </HelpBox>
            )}
        </div>
    );
}