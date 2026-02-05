/**
 * Unit tests for date parsing utilities
 */
import { parseDateString, parseCommaSeparatedDates } from "../dateParsers";

describe("dateParsers", () => {
    describe("parseDateString", () => {
        it("should parse valid ISO date string", () => {
            const result = parseDateString("2024-02-05T00:00:00Z");
            expect(result).toBeInstanceOf(Date);
            expect(result?.getUTCFullYear()).toBe(2024);
            expect(result?.getUTCMonth()).toBe(1); // February is month 1 (0-indexed)
            expect(result?.getUTCDate()).toBe(5);
        });

        it("should parse valid ISO datetime string", () => {
            const result = parseDateString("2024-02-05T15:30:00Z");
            expect(result).toBeInstanceOf(Date);
            expect(result?.getUTCHours()).toBe(15);
            expect(result?.getUTCMinutes()).toBe(30);
        });

        it("should trim whitespace", () => {
            const result = parseDateString("  2024-02-05T00:00:00Z  ");
            expect(result).toBeInstanceOf(Date);
            expect(result?.getUTCFullYear()).toBe(2024);
        });

        it("should return undefined for invalid date string", () => {
            const result = parseDateString("not-a-date");
            expect(result).toBeUndefined();
        });

        it("should return undefined for empty string", () => {
            const result = parseDateString("");
            expect(result).toBeUndefined();
        });
    });

    describe("parseCommaSeparatedDates", () => {
        it("should parse comma-separated date strings", () => {
            const result = parseCommaSeparatedDates("2024-01-01T00:00:00Z,2024-02-05T00:00:00Z,2024-03-15T00:00:00Z");
            expect(result).toHaveLength(3);
            expect(result?.[0].getUTCFullYear()).toBe(2024);
            expect(result?.[0].getUTCMonth()).toBe(0); // January
            expect(result?.[1].getUTCMonth()).toBe(1); // February
            expect(result?.[2].getUTCMonth()).toBe(2); // March
        });

        it("should handle dates with whitespace", () => {
            const result = parseCommaSeparatedDates("2024-01-01T00:00:00Z , 2024-02-05T00:00:00Z , 2024-03-15T00:00:00Z");
            expect(result).toHaveLength(3);
        });

        it("should filter out invalid dates", () => {
            const result = parseCommaSeparatedDates("2024-01-01T00:00:00Z,invalid,2024-03-15T00:00:00Z");
            expect(result).toHaveLength(2);
            expect(result?.[0].getUTCMonth()).toBe(0);
            expect(result?.[1].getUTCMonth()).toBe(2);
        });

        it("should return undefined for empty string", () => {
            const result = parseCommaSeparatedDates("");
            expect(result).toBeUndefined();
        });

        it("should return undefined for undefined input", () => {
            const result = parseCommaSeparatedDates(undefined);
            expect(result).toBeUndefined();
        });

        it("should return undefined for whitespace-only string", () => {
            const result = parseCommaSeparatedDates("   ");
            expect(result).toBeUndefined();
        });

        it("should handle single date", () => {
            const result = parseCommaSeparatedDates("2024-02-05T00:00:00Z");
            expect(result).toHaveLength(1);
            expect(result?.[0].getUTCFullYear()).toBe(2024);
        });
    });
});
