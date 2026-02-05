/**
 * Type guards and validators for the Delorie-Dates widget
 */

/**
 * Type guard to check if a value is a date array (range)
 */
export const isDateArray = (
    value: Date | [Date | null, Date | null] | null | undefined
): value is [Date | null, Date | null] => {
    return Array.isArray(value);
};

/**
 * Type guard to check if a value is a single Date
 */
export const isSingleDate = (
    value: Date | [Date | null, Date | null] | null | undefined
): value is Date => {
    return value instanceof Date;
};

/**
 * Type guard to check if a value is null
 */
export const isNullDate = (
    value: Date | [Date | null, Date | null] | null | undefined
): value is null => {
    return value === null;
};

/**
 * Validate if a string is a valid date
 */
export const isValidDateString = (str: string): boolean => {
    const date = new Date(str);
    return !isNaN(date.getTime());
};
