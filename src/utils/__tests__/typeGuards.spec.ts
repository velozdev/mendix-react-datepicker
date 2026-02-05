/**
 * Unit tests for type guards
 */
import { isDateArray, isSingleDate, isNullDate, isValidDateString } from "../typeGuards";

describe("typeGuards", () => {
    describe("isDateArray", () => {
        it("should return true for date array", () => {
            const dateArray: [Date | null, Date | null] = [new Date(), new Date()];
            expect(isDateArray(dateArray)).toBe(true);
        });

        it("should return true for array with null values", () => {
            const dateArray: [Date | null, Date | null] = [null, null];
            expect(isDateArray(dateArray)).toBe(true);
        });

        it("should return false for single Date", () => {
            expect(isDateArray(new Date())).toBe(false);
        });

        it("should return false for null", () => {
            expect(isDateArray(null)).toBe(false);
        });

        it("should return false for undefined", () => {
            expect(isDateArray(undefined)).toBe(false);
        });
    });

    describe("isSingleDate", () => {
        it("should return true for Date object", () => {
            expect(isSingleDate(new Date())).toBe(true);
        });

        it("should return false for date array", () => {
            const dateArray: [Date | null, Date | null] = [new Date(), new Date()];
            expect(isSingleDate(dateArray)).toBe(false);
        });

        it("should return false for null", () => {
            expect(isSingleDate(null)).toBe(false);
        });

        it("should return false for undefined", () => {
            expect(isSingleDate(undefined)).toBe(false);
        });
    });

    describe("isNullDate", () => {
        it("should return true for null", () => {
            expect(isNullDate(null)).toBe(true);
        });

        it("should return false for Date object", () => {
            expect(isNullDate(new Date())).toBe(false);
        });

        it("should return false for date array", () => {
            const dateArray: [Date | null, Date | null] = [new Date(), new Date()];
            expect(isNullDate(dateArray)).toBe(false);
        });

        it("should return false for undefined", () => {
            expect(isNullDate(undefined)).toBe(false);
        });
    });

    describe("isValidDateString", () => {
        it("should return true for valid ISO date", () => {
            expect(isValidDateString("2024-02-05")).toBe(true);
        });

        it("should return true for valid ISO datetime", () => {
            expect(isValidDateString("2024-02-05T15:30:00")).toBe(true);
        });

        it("should return true for other valid date formats", () => {
            expect(isValidDateString("02/05/2024")).toBe(true);
            expect(isValidDateString("February 5, 2024")).toBe(true);
        });

        it("should return false for invalid date string", () => {
            expect(isValidDateString("not-a-date")).toBe(false);
        });

        it("should return false for empty string", () => {
            expect(isValidDateString("")).toBe(false);
        });
    });
});
