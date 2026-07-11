import axios from "axios";

type BackendErrorBody = {
    message?: string;
    requestId?: string;
    issues?: Array<{message?: string}>;
    error?: {
        issues?: Array<{message?: string}>;
    };
};

const firstIssueMessage = (body: BackendErrorBody) => {
    return body.issues?.[0]?.message || body.error?.issues?.[0]?.message;
}

export const getApiErrorMessage = (error: unknown, fallback = "Something went wrong. Please try again.") => {
    if(!axios.isAxiosError<BackendErrorBody>(error)){
        return error instanceof Error ? error.message : fallback;
    }

    const body = error.response?.data;
    const message = body?.message || firstIssueMessage(body || {}) || error.message || fallback;
    const requestId = body?.requestId;

    return requestId ? `${message} (Request ID: ${requestId})` : message;
}

export const logApiError = (scope: string, error: unknown) => {
    if(import.meta.env.DEV){
        console.error(`[${scope}]`, error);
    }
}
