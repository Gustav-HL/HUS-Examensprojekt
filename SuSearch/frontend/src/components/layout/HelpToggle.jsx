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
className="theme-toggle relative z-60 text-primary dark:text-accent"

      onClick={onToggleHelp}
      aria-label={helpMode ? 'Stäng hjälpläge' : 'Aktivera hjälpläge'}
      aria-pressed={helpMode}
      title={
        helpMode
          ? 'Stäng av hjälpläget'
          : 'Tryck för hjälp om vilka element som är klickbara eller interaktiva'
}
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