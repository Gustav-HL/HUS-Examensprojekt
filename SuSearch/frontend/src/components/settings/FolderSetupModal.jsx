import { useEffect, useRef } from 'react';
import FolderSelector from './FolderSelector';
import { ContrastToggle } from '../layout/ThemeToggle';
import './FolderSetupModal.css';

/**
 * Displays the folder setup modal and the scanning status.
 */
export default function FolderSetupModal({
    selectedFolder,
    onSelectFolder,
    onRemoveFolder,
    onClose,
    isScanning,
    folderError,
    isPreviewMode,
    isHighContrast,
    onToggleContrast
}) {
    const modalRef = useRef(null);

    // Move focus to the modal when it opens or scanning changes.
    useEffect(() => {
        modalRef.current?.focus();
    }, [isScanning]);

    /**
     * Handles keyboard navigation inside the modal.
     */
    function handleKeyDown(event) {
        if (event.key === 'Escape' && (selectedFolder || isPreviewMode) && !isScanning) {
            onClose();
        }

        if (event.key === 'Tab') {
            const buttons = modalRef.current.querySelectorAll(
                'button:not(:disabled)'
            );

            if (buttons.length === 0) {
                event.preventDefault();
                return;
            }

            const firstButton = buttons[0];
            const lastButton = buttons[buttons.length - 1];

            if (event.shiftKey &&
                (document.activeElement === firstButton ||
                 document.activeElement === modalRef.current)) {
                event.preventDefault();
                lastButton.focus();
            } else if (!event.shiftKey &&
                document.activeElement === lastButton) {
                event.preventDefault();
                firstButton.focus();
            }
        }
    }

    return (
        <div className="folder-modal-overlay">
            <section
                ref={modalRef}
                tabIndex={-1}
                onKeyDown={handleKeyDown}
                className="folder-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="folder-modal-title"
                aria-describedby="folder-modal-description"
            >
                <div className="folder-modal-accessibility">
                    <ContrastToggle
                        isHighContrast={isHighContrast}
                        onToggleContrast={onToggleContrast}
                    />
                </div>
                <h2 id="folder-modal-title">
                    {selectedFolder
                        ? 'Hantera projektmapp'
                        : 'Välkommen till SuSearch'}
                </h2>

                <p id="folder-modal-description">
                    Välj en mapp som ska skannas.
                </p>

                {isScanning ? (
                    <div className="folder-modal-loading" role="status">
                        <div
                            className="folder-modal-spinner"
                            aria-hidden="true"
                        />
                        <p>Skannar dokument...</p>

                        <span className="folder-modal-loading-info">
                            Det kan ta en stund beroende på
                            antalet dokument i mappen.
                        </span>
                    </div>
                ) : (
                    <>
                        <FolderSelector
                            selectedFolder={selectedFolder}
                            onSelectFolder={onSelectFolder}
                            disabled={isPreviewMode}
                        />
                        {isPreviewMode && (
                            <p>
                                Mappval är endast tillgängligt i desktopappen.
                            </p>
                        )}

                        {folderError && (
                            <p className="folder-modal-error" role="alert">
                                {folderError}
                            </p>
                        )}

                        {(selectedFolder || isPreviewMode) && (
                            <div className="folder-modal-actions">
                                {selectedFolder && onRemoveFolder && !isPreviewMode && (
                                    <button
                                        type="button"
                                        className="folder-modal-remove"
                                        onClick={onRemoveFolder}
                                    >
                                        Ta bort mapp
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={onClose}
                                >
                                    Stäng
                                </button>
                            </div>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}