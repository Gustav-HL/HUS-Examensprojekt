import HelpBox from '../help/HelpBox';
import { searchHelpTexts } from '../help/HelpTexts';
import './ThemeToggle.css';

/**
 * Switches between light and dark themes.
 * The icons are local files in public/images.
 *
 * @param {Object} props - Component properties.
 * @param {'light'|'dark'} props.theme - Current theme.
 * @param {Function} props.onToggleTheme - Toggles the theme.
 * @param {boolean} [props.helpMode=false] - Indicates if contextual help is active.
 */
export default function ThemeToggle({
    theme,
    onToggleTheme,
    helpMode = false
}) {
    const isDark = theme === 'dark';

    return (
        <div className={`relative shrink-0 ${helpMode ? 'z-50' : ''}`}>

            <button
                type="button"
                className={`theme-toggle ${
                    helpMode
                        ? 'relative z-50 shadow-[0_0_8pt_#fff] bg-background! dark:bg-navy!'
                        : ''
                }`}
                onClick={onToggleTheme}
                aria-label={isDark ? 'Byt till ljust tema' : 'Byt till mörkt tema'}
                aria-describedby={helpMode ? 'help-theme' : undefined}
                title={isDark ? 'Ljust tema' : 'Mörkt tema'}
            >
                <img
                    className="theme-toggle__icon"
                    src={isDark ? '/images/sun-accent.svg' : '/images/moon-navy.svg'}
                    alt=""
                    aria-hidden="true"
                />
            </button>

            {/* Displays contextual help for the theme toggle. */}
            {helpMode && (
                <HelpBox id="help-theme" position="left">
                    {searchHelpTexts.theme}
                </HelpBox>
            )}

        </div>
    );
}

/**
 * Turns on and off WCAG high contrast mode.
 * The icons are local files in public/images.
 *
 * @param {Object} props - Component properties.
 * @param {boolean} props.isHighContrast - Current contrast state.
 * @param {Function} props.onToggleContrast - Toggles the WCAG theme.
 * @param {boolean} [props.helpMode=false] - Indicates if contextual help is active.
 */
export function ContrastToggle({
    isHighContrast,
    onToggleContrast,
    helpMode = false
}) {
    const wcagContrast = isHighContrast
        ? "Stäng av WCAG hög kontrast"
        : "Slå på WCAG hög kontrast";

    return (
        <div className={`relative shrink-0 ${helpMode ? 'z-50' : ''}`}>

            <button
                type="button"
                className={`theme-toggle ${
                    helpMode
                        ? 'relative z-50 shadow-[0_0_8pt_#fff] bg-background! dark:bg-navy!'
                        : ''
                }`}
                onClick={onToggleContrast}
                aria-label={wcagContrast}
                aria-describedby={helpMode ? 'help-contrast' : undefined}
                title={wcagContrast}
            >
                <img
                    className="theme-toggle__icon theme-toggle_icon--eye"
                    src="/images/visibility-eye.svg"
                    alt="Icon symbolises an eye"
                    aria-hidden="true"
                />
            </button>

            {/* Displays contextual help for the contrast toggle. */}
            {helpMode && (
                <HelpBox
                    id="help-contrast"
                    position="bottom"
                    className="
                    left-auto! right-0! translate-x-0!
                    before:left-auto! before:right-[22px]!"
                >
                    {searchHelpTexts.contrast}
                </HelpBox>
            )}

        </div>
    );
}