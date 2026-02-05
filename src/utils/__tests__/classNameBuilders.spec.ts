/**
 * Unit tests for className builder utilities
 */
import {
    buildContainerClass,
    buildInputClass,
    buildLabelClass,
    buildCalendarClass,
    calculateWidthDefaults,
    buildInputWrapperStyle
} from "../classNameBuilders";

describe("classNameBuilders", () => {
    describe("buildContainerClass", () => {
        it("should build class with vertical layout", () => {
            const result = buildContainerClass("top", false, "right");
            expect(result).toContain("delorie-date-container");
            expect(result).toContain("delorie-date-vertical");
            expect(result).not.toContain("delorie-date-horizontal");
        });

        it("should build class with horizontal layout", () => {
            const result = buildContainerClass("left", false, "right");
            expect(result).toContain("delorie-date-container");
            expect(result).toContain("delorie-date-horizontal");
            expect(result).not.toContain("delorie-date-vertical");
        });

        it("should include icon-left class when icon is shown on left", () => {
            const result = buildContainerClass("top", true, "left");
            expect(result).toContain("delorie-date-icon-left");
            expect(result).not.toContain("delorie-date-icon-right");
        });

        it("should include icon-right class when icon is shown on right", () => {
            const result = buildContainerClass("top", true, "right");
            expect(result).toContain("delorie-date-icon-right");
            expect(result).not.toContain("delorie-date-icon-left");
        });

        it("should not include icon classes when icon is not shown", () => {
            const result = buildContainerClass("top", false, "right");
            expect(result).not.toContain("delorie-date-icon-left");
            expect(result).not.toContain("delorie-date-icon-right");
        });

        it("should include custom className", () => {
            const result = buildContainerClass("top", false, "right", "my-custom-class");
            expect(result).toContain("my-custom-class");
        });
    });

    describe("buildInputClass", () => {
        it("should include disabled class when not editable", () => {
            const result = buildInputClass(false, false);
            expect(result).toContain("delorie-date-input");
            expect(result).toContain("delorie-date-disabled");
        });

        it("should include readonly class when readonly", () => {
            const result = buildInputClass(true, true);
            expect(result).toContain("delorie-date-input");
            expect(result).toContain("delorie-date-readonly");
        });

        it("should include both base and custom classes", () => {
            const result = buildInputClass(true, false, "base-class", "custom-class");
            expect(result).toContain("delorie-date-input");
            expect(result).toContain("base-class");
            expect(result).toContain("custom-class");
        });

        it("should not include state classes when editable and not readonly", () => {
            const result = buildInputClass(true, false);
            expect(result).toBe("delorie-date-input");
        });
    });

    describe("buildLabelClass", () => {
        it("should return base label class", () => {
            const result = buildLabelClass();
            expect(result).toBe("delorie-date-label");
        });

        it("should include custom className", () => {
            const result = buildLabelClass("my-label-class");
            expect(result).toContain("delorie-date-label");
            expect(result).toContain("my-label-class");
        });
    });

    describe("buildCalendarClass", () => {
        it("should return base calendar class", () => {
            const result = buildCalendarClass();
            expect(result).toBe("delorie-date-calendar");
        });

        it("should include custom className", () => {
            const result = buildCalendarClass("my-calendar-class");
            expect(result).toContain("delorie-date-calendar");
            expect(result).toContain("my-calendar-class");
        });
    });

    describe("calculateWidthDefaults", () => {
        it("should return single date defaults when not selecting range", () => {
            const result = calculateWidthDefaults(false);
            expect(result.defaultMin).toBe(200);
            expect(result.defaultMax).toBe(400);
        });

        it("should return range defaults when selecting range", () => {
            const result = calculateWidthDefaults(true);
            expect(result.defaultMin).toBe(300);
            expect(result.defaultMax).toBe(500);
        });
    });

    describe("buildInputWrapperStyle", () => {
        it("should build style object with correct width values", () => {
            const result = buildInputWrapperStyle(250, 450);
            expect(result).toEqual({
                minWidth: "250px",
                maxWidth: "450px",
                width: "100%"
            });
        });

        it("should handle different width values", () => {
            const result = buildInputWrapperStyle(100, 600);
            expect(result.minWidth).toBe("100px");
            expect(result.maxWidth).toBe("600px");
        });
    });
});
