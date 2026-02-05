/**
 * Unit tests for date formatting utilities
 */
import { getFormatFromPreset, buildFinalDateFormat, formatWeekDay } from "../dateFormatters";

describe("dateFormatters", () => {
    describe("getFormatFromPreset", () => {
        it("should return US standard format", () => {
            expect(getFormatFromPreset("us_standard")).toBe("MM/dd/yyyy");
        });

        it("should return US format with time", () => {
            expect(getFormatFromPreset("us_with_time")).toBe("MM/dd/yyyy h:mm aa");
        });

        it("should return European format", () => {
            expect(getFormatFromPreset("european")).toBe("dd/MM/yyyy");
        });

        it("should return ISO format", () => {
            expect(getFormatFromPreset("iso")).toBe("yyyy-MM-dd");
        });

        it("should return default format for unknown preset", () => {
            expect(getFormatFromPreset("unknown")).toBe("MM/dd/yyyy");
        });
    });

    describe("buildFinalDateFormat", () => {
        it("should use custom format when provided", () => {
            const result = buildFinalDateFormat("dd-MM-yy", "us_standard", "none");
            expect(result).toBe("dd-MM-yy");
        });

        it("should use preset when no custom format", () => {
            const result = buildFinalDateFormat(undefined, "european", "none");
            expect(result).toBe("dd/MM/yyyy");
        });

        it("should add abbreviated day of week", () => {
            const result = buildFinalDateFormat(undefined, "us_standard", "abbreviated");
            expect(result).toBe("EEE, MM/dd/yyyy");
        });

        it("should add full day of week", () => {
            const result = buildFinalDateFormat(undefined, "us_standard", "full");
            expect(result).toBe("EEEE, MM/dd/yyyy");
        });

        it("should not duplicate abbreviated day if already present", () => {
            const result = buildFinalDateFormat("EEE, MM/dd/yyyy", "us_standard", "abbreviated");
            expect(result).toBe("EEE, MM/dd/yyyy");
        });

        it("should not duplicate full day if already present", () => {
            const result = buildFinalDateFormat("EEEE, MM/dd/yyyy", "us_standard", "full");
            expect(result).toBe("EEEE, MM/dd/yyyy");
        });
    });

    describe("formatWeekDay", () => {
        it("should return first character for narrow format", () => {
            expect(formatWeekDay("Monday", "narrow")).toBe("M");
            expect(formatWeekDay("Tuesday", "narrow")).toBe("T");
        });

        it("should return first 3 characters for short format", () => {
            expect(formatWeekDay("Monday", "short")).toBe("Mon");
            expect(formatWeekDay("Tuesday", "short")).toBe("Tue");
        });

        it("should return full name for long format", () => {
            expect(formatWeekDay("Monday", "long")).toBe("Monday");
            expect(formatWeekDay("Tuesday", "long")).toBe("Tuesday");
        });
    });
});
