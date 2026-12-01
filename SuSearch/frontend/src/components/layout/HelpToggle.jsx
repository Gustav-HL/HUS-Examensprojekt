/**
 * Activates or deactivates contextual help mode.
 *
 * @param {Object} props - Component properties.
 * @param {boolean} props.helpMode - Current help mode state.
 * @param {Function} props.onToggleHelp - Toggles help mode.
 */
export default function HelpToggle({ 
  helpMode, 
  onToggleHelp }) {
  return (
    <button
      type="button"
      className="
      relative z-60 inline-flex h-11 w-11 shrink-0
      cursor-pointer items-center justify-center
      rounded-full border border-lightgray bg-background
      text-primary transition-colors duration-200
      hover:border-secondary hover:bg-secondary/10
      focus-visible:outline-2 focus-visible:outline-offset-2
      focus-visible:outline-accent
      dark:border-accent/40 dark:bg-white/10 dark:text-accent
      dark:hover:border-accent dark:hover:bg-white/20
      motion-reduce:transition-none"

      onClick={onToggleHelp}
      aria-label={helpMode ? 'Stäng hjälpläge' : 'Aktivera hjälpläge'}
      aria-pressed={helpMode}
      title={helpMode ? 'Stäng hjälp' : 'Hjälp'}
    >
      <span
        className="text-[22px] font-semibold leading-none"
        aria-hidden="true"
      >
        {helpMode ? '×' : '?'}
      </span>
    </button>
  );
}