

import HelpAccordion from './HelpAccordion';
import { overviewHelpItems } from './HelpTexts';

/**
 * Displays guidance for interpreting document information.
 */
export default function OverviewHelp() {
    return (
        <HelpAccordion
            title="Så tolkar du dokumentinformationen"
            items={overviewHelpItems}
        />
    );
}