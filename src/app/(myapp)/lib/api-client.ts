"use client";

interface ExtendedRequestInit extends RequestInit {
    isTextResponse?: boolean;
}

export interface ErrorResponse extends Error {
    title: string;
    status: number;
    details: string;
    message: string;
}

/**
 * Generic API client for making HTTP requests
 */
export async function callApi<T>(
    endpoint: string,
    options: ExtendedRequestInit = {},
): Promise<T> {
    // Use NEXT_PUBLIC_API_URL if set, otherwise construct from known service URL
    // The API is typically served from the inss_core_service
    const baseUrl = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const fullEndpoint = `${baseUrl}${endpoint}`;

    const baseHeaders: Record<string, string> = {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...((options.headers as Record<string, string>) || {}),
    };

    // Remove Content-Type for FormData
    if (options.body instanceof FormData) {
        delete baseHeaders["Content-Type"];
    }

    const response = await fetch(fullEndpoint, {
        ...options,
        headers: baseHeaders,
    });

    if (!response.ok) {
        const errorData = (await response
            .json()
            .catch(() => ({}))) as ErrorResponse;
        const errorMessage =
            errorData.details ||
            errorData.message ||
            `API Error (${response.status})`;
        const error = new Error(errorMessage) as ErrorResponse;
        error.status = response.status;
        error.title = errorData.title;
        error.details = errorData.details;
        throw error;
    }

    if (options.isTextResponse) {
        return (await response.text()) as unknown as T;
    }

    // Handle 204 No Content (delete operations) or empty responses
    if (
        response.status === 204 ||
        response.headers.get("content-length") === "0"
    ) {
        return {} as T;
    }

    return (await response.json()) as T;
}
