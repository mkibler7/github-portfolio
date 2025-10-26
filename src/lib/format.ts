export function formatDateISO(iso: string) {
    // e.g., "2025-10-09"   (deterministic)
    return new Date(iso).toISOString().slice(0, 10);
}

export function formatDatePretty(iso: string) {
    
    // e.g., "Oct 9, 2025"  (deterministic: fixed locale/options)
    return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "UTC", // avoid local TZ drift
    }).format(new Date(iso));
}