/**
 * Date formatting utilities for the Delorie-Dates widget
 */

/**
 * Convert a date format preset to its corresponding format string
 * @param preset - The preset identifier
 * @returns The format string compatible with date-fns
 */
export const getFormatFromPreset = (preset: string): string => {
    switch (preset) {
        case "us_standard":
            return "MM/dd/yyyy";
        case "us_with_time":
            return "MM/dd/yyyy h:mm aa";
        case "us_24h_time":
            return "MM/dd/yyyy HH:mm";
        case "european":
            return "dd/MM/yyyy";
        case "european_with_time":
            return "dd/MM/yyyy HH:mm";
        case "iso":
            return "yyyy-MM-dd";
        case "iso_with_time":
            return "yyyy-MM-dd HH:mm";
        case "written_short":
            return "MMM dd, yyyy";
        case "written_full":
            return "MMMM do, yyyy";
        case "written_with_day":
            return "EEE, MMM dd, yyyy";
        case "written_full_day":
            return "EEEE, MMMM d, yyyy";
        case "time_12h":
            return "h:mm aa";
        case "time_24h":
            return "HH:mm";
        default:
            return "MM/dd/yyyy";
    }
};

/**
 * Build the final date format string with optional day of week prefix
 * @param customFormat - Optional custom format override
 * @param preset - The format preset to use if no custom format provided
 * @param showDayOfWeek - Whether to show abbreviated, full, or no day of week
 * @returns The complete format string
 */
export const buildFinalDateFormat = (
    customFormat: string | undefined,
    preset: string,
    showDayOfWeek: "none" | "abbreviated" | "full"
): string => {
    // Use custom format if provided, otherwise use preset
    const baseFormat = customFormat || getFormatFromPreset(preset);

    // Add day of week prefix if requested and not already in format
    if (showDayOfWeek === "abbreviated" && !baseFormat.includes("EEE")) {
        return `EEE, ${baseFormat}`;
    } else if (showDayOfWeek === "full" && !baseFormat.includes("EEEE")) {
        return `EEEE, ${baseFormat}`;
    }
    return baseFormat;
};

/**
 * Format weekday name based on the specified format
 * @param nameOfDay - The full name of the day
 * @param format - The format to apply (narrow/short/long)
 * @returns The formatted weekday name
 */
export const formatWeekDay = (nameOfDay: string, format: "narrow" | "short" | "long"): string => {
    switch (format) {
        case "narrow":
            return nameOfDay.charAt(0);
        case "short":
            return nameOfDay.slice(0, 3);
        case "long":
        default:
            return nameOfDay;
    }
};
