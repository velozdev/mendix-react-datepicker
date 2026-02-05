/**
 * CSS className building utilities for the Delorie-Dates widget
 */
import classNames from "classnames";

/**
 * Build the container CSS class based on layout and icon configuration
 */
export const buildContainerClass = (
    labelPosition: "top" | "left",
    showIcon: boolean,
    iconPosition: "left" | "right",
    customClassName?: string
): string => {
    return classNames(
        "delorie-date-container",
        {
            "delorie-date-horizontal": labelPosition === "left",
            "delorie-date-vertical": labelPosition === "top",
            "delorie-date-icon-left": showIcon && iconPosition === "left",
            "delorie-date-icon-right": showIcon && iconPosition === "right"
        },
        customClassName
    );
};

/**
 * Build the input CSS class based on editability and state
 */
export const buildInputClass = (
    isEditable: boolean,
    readOnly: boolean,
    baseClass?: string,
    customClass?: string
): string => {
    return classNames("delorie-date-input", baseClass, customClass, {
        "delorie-date-disabled": !isEditable,
        "delorie-date-readonly": readOnly
    });
};

/**
 * Build the label CSS class
 */
export const buildLabelClass = (customClassName?: string): string => {
    return classNames("delorie-date-label", customClassName);
};

/**
 * Build the calendar CSS class
 */
export const buildCalendarClass = (customClassName?: string): string => {
    return classNames("delorie-date-calendar", customClassName);
};

/**
 * Calculate default width values based on selection mode
 */
export const calculateWidthDefaults = (selectsRange: boolean) => {
    return {
        defaultMin: selectsRange ? 300 : 200,
        defaultMax: selectsRange ? 500 : 400
    };
};

/**
 * Build input wrapper style with width constraints
 */
export const buildInputWrapperStyle = (
    minWidth: number,
    maxWidth: number
): React.CSSProperties => {
    return {
        minWidth: `${minWidth}px`,
        maxWidth: `${maxWidth}px`,
        width: "100%"
    };
};
