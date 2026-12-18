import { useEffect, useRef, useState } from 'react';
import FolderSelector from './FolderSelector';
import { ContrastToggle } from '../layout/ThemeToggle';
import './FolderSetupModal.css';

/**
 * Displays the folder setup modal and the scanning status.
 */
export default function FolderSetupModal({
    selectedFolder,
    activeFolder,
    folders = [],
    excludedFolders = [],
    onSelectFolder,
    onToggleFolder,
    onToggleAllFolders,
    onScan,
    onScanSavedFolder,
    onRemoveFolder,
    onClose,
    onCancel,
    isScanning,
    scanStatus = '',
    folderError,
    hasUpdates = false,
    isPreviewMode,
    isHighContrast,
    onToggleContrast
}) {
    const modalRef = useRef(null);
    const [scanCompleted, setScanCompleted] = useState(false);
    const hasScanned = useRef(false);

    useEffect(() => {
        if (hasScanned.current && !isScanning && !folderError) {
            setScanCompleted(true);
        }
        if (isScanning) {
            setScanCompleted(false);
        }
        hasScanned.current = isScanning;
    }, [isScanning, folderError]);

    function handleClose() {
        setScanCompleted(false);
        onClose();
    }

    const [isCancelling, setIsCancelling] = useState(false);
    const wasCancelled = useRef(false);

    useEffect(() => {
        if (isScanning) wasCancelled.current = false;
    }, [isScanning]);

    useEffect(() => {
        if (!isScanning) setIsCancelling(false);
    }, [isScanning]);

    // Move focus to the modal when it opens or scanning changes.
    useEffect(() => {
        modalRef.current?.focus();
    }, [isScanning, scanCompleted, hasUpdates]);

    /**
     * Handles keyboard navigation inside the modal.
     */
    function handleKeyDown(event) {
        if (event.key === 'Escape' && (selectedFolder || isPreviewMode) && !isScanning) {
            handleClose();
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

    const match = scanStatus.match(/(\d+)\/(\d+)/);
    const progress = match ? Math.round((Number(match[1]) / Number(match[2])) * 100) : 0;

    const [statusPart, namePart = ''] = scanStatus
        ? scanStatus.split('\n')
        : ['Skannar dokument...', ''];

    const currenlyScannedName = namePart.replace(/^Namn:\s*/i, '');

    function getLoadingMessage() {
        if (progress === 0) {
            return 'Förbereder skanning av mappen :)';
        }
        if (progress < 20) {
            return 'Läser in dokument och extraherar all smaskig data. :P';
        }
        if (progress < 40) {
            return 'Kämpar på för fullt! :/';
        }
        if (progress < 43) {
            return 'Tar en kaffe paus. C[_]';
        }
        if (progress < 60) {
            return 'Vilka fantastiska dokument!. (*^*)';
        }
        if (progress < 70) {
            return 'Stannar hemma och läser i lugn och ro. <:o';
        }
        if (progress < 90) {
            return 'Snart klar, jag lovar!. >.<';
        }
        if (progress < 95) {
            return 'Sätter prickar över i:n. \u0131\u0131\\... ';
        }
        return 'Slutför skanningen. ^_^';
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
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="folder-modal-accessibility justify-self-start">
                        <ContrastToggle
                            isHighContrast={isHighContrast}
                            onToggleContrast={onToggleContrast}
                        />
                    </div>
                    <h2 id="folder-modal-title" className="text-center">
                        {hasUpdates
                            ? 'Uppdateringar tillgängliga'
                            : selectedFolder
                                ? 'Skanna Projektmapp'
                                : 'Välkommen till SuSearch'}
                    </h2>
                    <div aria-hidden="true" />
                </div>
                <p id="folder-modal-description" className="text-center">
                    {selectedFolder
                        ? `Aktuell sökmapp: ${selectedFolder}`
                        : 'Välj vilken mapp SuSearch ska söka efter dokument i.'}
                </p>

                {isScanning ? (
                    <div className="folder-modal-loading" role="status">
                        <div
                            className="folder-modal-spinner"
                            aria-hidden="true"
                        />

                        <div className="w-full my-2">
                            <div className="flex items-center justify-between gap-4 mb-1.5 text-sm">
                                <span className="font-bold whitespace-nowrap">
                                    {statusPart}
                                </span>

                                {currenlyScannedName && (
                                    <div className="relative group min-w-0">
                                        <span className="block truncate opacity-80 text-right cursor-help">
                                            {currenlyScannedName}
                                        </span>

                                        <div
                                            role="tooltip"
                                            className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute bottom-full right-0 p-1 bg-lightgray">
                                            {currenlyScannedName}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="w-full bg-lightgray rounded-full h-2.5 overflow-hidden">
                                <div
                                    className="bg-primary dark:bg-accent h-2.5 rounded-full transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <div>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    title="Avbryt pågående skanning"
                                    disabled={isCancelling}
                                    onClick={() => {
                                        setIsCancelling(true);
                                        wasCancelled.current = true;
                                        onCancel();
                                    }}
                                >
                                    {isCancelling ? 'Avbryter efter aktuell fil...' : 'Avbryt skanning'}
                                </button>
                            </div>
                        </div>

                        <span className="folder-modal-loading-info">
                            {getLoadingMessage()}
                        </span>
                    </div>
                ) : scanCompleted ? (
                    <div className="folder-modal-loading" role="status">
                        <div className="w-full my-2">
                            <div className="flex items-center justify-between gap-4 mb-1.5 text-sm">
                                <span className="font-bold">{wasCancelled.current ? "Skanningen avbröts" : "Skanningen är klar!"}</span>
                                <span className="font-bold">{wasCancelled.current ? "" : "100%"}</span>
                            </div>
                            <div className="w-full bg-lightgray rounded-full h-2.5 overflow-hidden">
                                <div className={wasCancelled.current ? "bg-red-500 dark:bg-red-400 h-2.5 rounded-full w-full" : "bg-primary dark:bg-accent h-2.5 rounded-full w-full"} />
                            </div>
                        </div>

                        <span className="folder-modal-loading-info">
                            {wasCancelled.current
                                ? "Resterande filer skannas nästa gång du uppdaterar. ^_^"
                                : "Alla dokument är indexerade och redo att sökas i. ^o^"}
                        </span>
                        <div className="">
                            <button type="button" className="btn btn-primary" onClick={handleClose} title="Stäng skanningsdialogen">
                                Klar
                            </button>
                        </div>
                    </div>
                ) : hasUpdates ? (
                    <div className="folder-modal">
                        <p className="mb-4 text-sm">
                            Vill du uppdatera databasen nu eller använda gamla data?
                        </p>

                        <div className="flex justify-center gap-3 w-full">
                            <button
                                type="button" className="btn btn-primary" onClick={onScanSavedFolder}
                                title="Uppdatera sökdatabasen">
                                Uppdatera
                            </button>
                            <button
                                type="button" className="btn btn-secondary" onClick={handleClose}
                                title="Fortsätt utan att uppdatera">
                                Använd gammal data
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <FolderSelector
                            activeFolder={activeFolder}
                            folders={folders}
                            excludedFolders={excludedFolders}
                            onSelectFolder={onSelectFolder}
                            onToggleFolder={onToggleFolder}
                            onToggleAllFolders={onToggleAllFolders}
                            onScan={onScan}
                            disabled={isPreviewMode}
                        />
                        {isPreviewMode && (
                            <p>
                                Val av sökmapp är endast tillgängligt i skrivbordsapplikationen.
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
                                        className="btn btn-secondary"
                                        onClick={onRemoveFolder}
                                        title="Ta bort vald sökmapp"
                                    >
                                        Ta bort sökmapp
                                    </button>
                                )}

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={handleClose}
                                    title="Stäng dialogen"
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