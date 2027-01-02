import { useEffect, useRef, useState } from 'react';
import './OptionsMenu.css';

/**
 * Displays application settings in the header.
 */
export default function OptionsMenu({
    onChangeFolder,
    onResetDatabase,
    isLoading,
    isScanning
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [textSize, setTextSize] = useState(
        () => Number(localStorage.getItem('textSize')) || 100
    );

    const menuRef = useRef(null);
    const buttonRef = useRef(null);

    // Apply and save the selected text size
    useEffect(() => {
        document.documentElement.style.fontSize = `${textSize}%`;
        localStorage.setItem('textSize', textSize);
    }, [textSize]);

    useEffect(() => {
        if (!isOpen) return;

        function handleClickOutside(event) {
            if (!menuRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setIsOpen(false);
                buttonRef.current?.focus();
            }
        }

        document.addEventListener('pointerdown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('pointerdown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    function handleAction(action) {
        setIsOpen(false);
        buttonRef.current?.focus();
        action?.();
    }

    return (
        <div className="options-menu" ref={menuRef}>
            <button
                ref={buttonRef}
                type="button"
                className="btn btn-icon options-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Inställningar"
                aria-expanded={isOpen}
                title="Inställningar"
            >
                <span className="options-symbol icon-settings" aria-hidden="true" />
            </button>

            {isOpen && (
                <section className="options-panel" aria-labelledby="options-heading">
                    <div className="options-header">
                        <h2 id="options-heading">Inställningar</h2>

                        <button
                            type="button"
                            className="options-close"
                            onClick={() => handleAction()}
                            aria-label="Stäng inställningar"
                            title="Stäng inställningar"
                        >
                            <span className="options-symbol icon-close" aria-hidden="true" />
                        </button>
                    </div>

                    <div className="options-section">
                        <h3>Tillgänglighet</h3>

                        <div className="text-size-header">
                            <label htmlFor="text-size">Textstorlek</label>
                            <span>{textSize}%</span>
                        </div>

                        <div className="text-size-controls">
                            <button
                                type="button"
                                className="text-size-button"
                                aria-label="Minska textstorlek"
                                title="Minska textstorlek"
                                disabled={textSize <= 100}
                                onClick={() => setTextSize(size => Math.max(100, size - 10))}
                            >
                                −
                            </button>

                            <input
                                id="text-size"
                                type="range"
                                min="100"
                                max="150"
                                step="10"
                                value={textSize}
                                onChange={(event) => setTextSize(Number(event.target.value))}
                            />

                            <button
                                type="button"
                                className="text-size-button"
                                aria-label="Öka textstorlek"
                                title="Öka textstorlek"
                                disabled={textSize >= 150}
                                onClick={() => setTextSize(size => Math.min(150, size + 10))}
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <div className="options-section">
                        <h3>Dokument och sökning</h3>

                        <button
                            type="button"
                            className="options-item"
                            onClick={() => handleAction(onChangeFolder)}
                            disabled={isScanning}
                        >
                            <span className="options-icon" aria-hidden="true">
                                <span className="options-symbol icon-folder" />
                            </span>

                            <span className="options-text">
                                <strong>Byt sökmapp</strong>
                                <small>Ändra aktuell dokumentmapp</small>
                            </span>

                            <span className="options-symbol icon-chevron" aria-hidden="true" />
                        </button>

                        <button
                            type="button"
                            className="options-item options-danger"
                            onClick={() => handleAction(onResetDatabase)}
                            disabled={isScanning || isLoading}
                        >
                            <span className="options-icon" aria-hidden="true">
                                <span className="options-symbol icon-trash" />
                            </span>

                            <span className="options-text">
                                <strong>Radera data</strong>
                                <small>Tar bort informationen från den skannade mappen i SuSearch.</small>
                            </span>
                        </button>
                    </div>
                </section>
            )}
        </div>
    );
}