/**
 * Date parsing utilities for the Delorie-Dates widget
 */

/**
 * Parse a date string to a Date object
 * @param dateStr - ISO date string or any parseable date string
 * @returns Parsed Date object or undefined if invalid
 */
export const parseDateString = (dateStr: string): Date | undefined => {
    try {
        const trimmed = dateStr.trim();
        const parsed = new Date(trimmed);
        return !isNaN(parsed.getTime()) ? parsed : undefined;
    } catch {
        return undefined;
    }
};

/**
 * Parse a comma-separated string of dates into an array of Date objects
 * @param dateString - Comma-separated ISO date strings
 * @returns Array of Date objects, or undefined if input is empty/invalid
 */
export const parseCommaSeparatedDates = (dateString?: string): Date[] | undefined => {
    if (!dateString || dateString.trim() === "") {
        return undefined;
    }
    try {
        return dateString
            .split(",")
            .map(d => parseDateString(d))
            .filter((d): d is Date => d !== undefined);
    } catch {
        return undefined;
    }
};
