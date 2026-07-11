import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { X } from "lucide-react";

type ErrorToastContextValue = {
    showError: (message: string) => void;
    clearError: () => void;
};

const ErrorToastContext = createContext<ErrorToastContextValue | null>(null);

export const ErrorToastProvider = ({children}: {children: ReactNode}) => {
    const [message, setMessage] = useState<string | null>(null);

    const clearError = useCallback(() => setMessage(null), []);
    const showError = useCallback((nextMessage: string) => {
        setMessage(nextMessage);
    }, []);

    const value = useMemo(() => ({showError, clearError}), [showError, clearError]);

    useEffect(() => {
        const handleAppError = (event: Event) => {
            const customEvent = event as CustomEvent<{message?: string}>;
            if(customEvent.detail?.message){
                showError(customEvent.detail.message);
            }
        };

        window.addEventListener("app:error", handleAppError);

        return () => {
            window.removeEventListener("app:error", handleAppError);
        };
    }, [showError]);

    return (
        <ErrorToastContext.Provider value={value}>
            {children}
            {message && (
                <div className="fixed right-4 top-4 z-[999] w-[calc(100vw-2rem)] max-w-md rounded-lg border border-red-200 bg-white px-4 py-3 text-sm text-red-800 shadow-lg">
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-red-500" />
                        <p className="flex-1 leading-5">{message}</p>
                        <button
                            type="button"
                            aria-label="Dismiss error"
                            onClick={clearError}
                            className="rounded p-1 text-red-500 hover:bg-red-50"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            )}
        </ErrorToastContext.Provider>
    );
}
