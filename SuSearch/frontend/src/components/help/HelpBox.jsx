/**
 * Displays a contextual help description.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.id - Unique description identifier.
 * @param {string} props.children - Help description.
 * @param {string} [props.position='top'] - Position relative to the target.
 * @param {string} [props.className=''] - Additional styling classes.
 */
export default function HelpBox({
    id,
    children,
    position = 'top',
    className = ''
}) {
    // Defines the available positions relative to the target element
    const positions = {
        top: 'bottom-full left-1/2 -translate-x-1/2 mb-6',
        bottom: 'top-full left-1/2 -translate-x-1/2 mt-6',
        left: 'right-full top-1/2 -translate-y-1/2 mr-6',
        right: 'left-full top-1/2 -translate-y-1/2 ml-6'
    };

    // Defines the direction and dimensions of the connector lines
    const connectors = {
        top: 'before:top-full before:left-1/2 before:w-0.5 before:h-6',
        bottom: 'before:bottom-full before:left-1/2 before:w-0.5 before:h-6',
        left: 'before:left-full before:top-1/2 before:w-6 before:h-0.5',
        right: 'before:right-full before:top-1/2 before:w-6 before:h-0.5'
    };
     // Renders the help description using a semantic paragraph element
    return (
        <p
            id={id}
            
            className={`
                absolute z-70 w-56
                rounded-xl border-2 border-white 
                p-3  backdrop-blur-[6px]
                font-body text-sm font-normal text-white
                text-left shadow-lg
                before:absolute before:content-['']
                before:bg-white
                ${positions[position]}
                ${connectors[position]}
                ${className}
            `}
        >
            {children}
        </p>
    );
}