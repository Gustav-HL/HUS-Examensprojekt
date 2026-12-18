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

/* Switch between light and dark mode */
export default function ThemeToggle({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';
  const label = isDark
    ? 'Byt till ljust tema'
    : 'Byt till mörkt tema';

  return (
    <button
      type="button"
      className="btn btn-icon theme-toggle"
      onClick={onToggleTheme}
      aria-label={label}
      title={label}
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

/* Toggle high contrast mode */
export function ContrastToggle({ isHighContrast, onToggleContrast }) {
  const label = isHighContrast
    ? 'Inaktivera hög kontrast'
    : 'Aktivera hög kontrast';

  return (
    <button
      type="button"
      className="btn btn-icon theme-toggle"
      onClick={onToggleContrast}
      aria-label={label}
      title={label}
    >
      <img
        className="theme-toggle__icon theme-toggle_icon--eye"
        src={getImageUrl('visibility-eye.svg')}
        alt=""
        aria-hidden="true"
      />
    </button>
  );
}