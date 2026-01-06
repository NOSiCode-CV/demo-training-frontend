import { useQuery } from "@tanstack/react-query";
import {IGRPOptionsProps} from "@igrp/igrp-framework-react-design-system";

/**
 * Supported combobox types
 */
export type ComboBoxType = "yesNo";

/**
 * Query keys
 */
export const comboboxKeys = {
    all: ["combobox"] as const,
    detail: (type: ComboBoxType) => [...comboboxKeys.all, type] as const,
};

/**
 * Static combobox resolver
 */
function fetchCombobox(type: ComboBoxType): Promise<IGRPOptionsProps[]> {
    switch (type) {
        case "yesNo":
            return Promise.resolve([
                { value: "true", label: "Yes" },
                { value: "false", label: "No" },
            ]);

        default:
            return Promise.resolve([]);
    }
}

/**
 * Combobox hook
 */
export function useCombobox(
    type: ComboBoxType,
    options?: {
        enabled?: boolean;
        staleTime?: number;
        refetchOnMount?: boolean;
    },
) {
    return useQuery({
        queryKey: comboboxKeys.detail(type),
        queryFn: () => fetchCombobox(type),
        enabled: options?.enabled !== false,
        staleTime: options?.staleTime ?? 5 * 60 * 1000, // 5 minutes
        refetchOnMount: options?.refetchOnMount ?? false,
    });
}