import './ThemeToggle.css';
import { getImageUrl } from "../../utils";
/**
 * Switches between light and dark themes.
 * The icons are local files in public/images.
 *
 * @param {Object} props - Component properties.
 * @param {'light'|'dark'} props.theme - Current theme.
 * @param {Function} props.onToggleTheme - Toggles the theme.
 */
export default function ThemeToggle({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggleTheme}
      aria-label={isDark ? 'Byt till ljust tema' : 'Byt till mörkt tema'}
      title={isDark ? 'Ljust tema' : 'Mörkt tema'}
    >
      <img
        className="theme-toggle__icon"
        src={getImageUrl(isDark ? 'sun-accent.svg' : 'moon-navy.svg')}
        alt=""
        aria-hidden="true"
      />
    </button>
  );

}


/**
 * Turns on and off WCAG high contrast mode.
 * The icons are local files in public/images.
 *
 * @param {Object} props - Component properties.
 * @param {'light'|'dark'} props.theme - Current theme.
 * @param {Function} props.onToggleContrast - Toggles the WCAG theme.
 */
export function ContrastToggle({ isHighContrast, onToggleContrast }) {
  const wcagContrast = isHighContrast
    ? "Stäng av WCAG hög kontrast"
    : "Slå på WCAG hög kontrast";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggleContrast}
      aria-label={wcagContrast}
      title={wcagContrast}
    >

      <img
        className="theme-toggle__icon theme-toggle_icon--eye"
        src="/images/visibility-eye.svg"
        alt="Icon symbolises an eye"
        aria-hidden="true"
      />
    </button>
  );
}
