export function initCardDetails(
    data: Record<string, any>,
): Array<{ label: string; content: string }> {
    return Object.entries(data).map(([key, value]) => ({
        label: key.charAt(0).toUpperCase() + key.slice(1),
        content: typeof value === "boolean" ? value ? "Yes" : "No" : value != null ? String(value) : "N/A",
    }));
}