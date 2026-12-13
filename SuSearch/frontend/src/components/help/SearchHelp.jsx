import HelpAccordion from './HelpAccordion';
import { searchHelpItems } from './HelpTexts';

/**
 * Displays getheneral info and search guidance for the system
 */
export default function SearchHelp() {
    return (
        <HelpAccordion
            title="Så fungerar SuSearch"
            items={searchHelpItems}
        />
    );
}