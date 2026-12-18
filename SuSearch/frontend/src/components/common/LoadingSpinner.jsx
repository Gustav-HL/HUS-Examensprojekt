import './LoadingSpinner.css';

/**
 * Reusable loading indicator component.
 *
 * @param {Object} props - Component properties.
 * @param {string} [props.message='Laddar...'] - Loading message.
 * @param {string} [props.size='medium'] - Spinner size.
 */
export default function LoadingSpinner({
    message = 'Laddar...',
    size = 'medium'
}) {
    return (
        <div
            className="loading-container"
            role={message ? 'status' : undefined}
            aria-hidden={message ? undefined : true}
        >
            <span
                className={`loading-spinner loading-spinner--${size}`}
                aria-hidden="true"
            />
            {message && <span>{message}</span>}
        </div>
    );
}