import HelpAccordion from './HelpAccordion';
import { searchHelpItems } from './HelpTexts';

/**
 * Displays general information and search guidance for the system.
 */
export default function SearchHelp() {
    return (
        <HelpAccordion
            title="Hur fungerar SuSearch?"
            items={searchHelpItems}
        />
    );
}