import './ThemeToggle.css';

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
        src={isDark ? '/images/sun-accent.svg' : '/images/moon-navy.svg'}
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
        src="/images/visibility-eye.svg"
        alt=""
        aria-hidden="true"
      />
    </button>
  );
}