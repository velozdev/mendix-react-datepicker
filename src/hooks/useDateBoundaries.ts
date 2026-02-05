/**
 * Custom hook for managing date boundaries (min/max dates)
 */
import { useMemo } from "react";
import { EditableValue, DynamicValue } from "mendix";
import { parseDateString } from "../utils/dateParsers";

export interface UseDateBoundariesParams {
    minDateType: "none" | "attribute" | "expression";
    minDate?: EditableValue<Date>;
    minDateExpression?: DynamicValue<string>;
    maxDateType: "none" | "attribute" | "expression";
    maxDate?: EditableValue<Date>;
    maxDateExpression?: DynamicValue<string>;
}

export interface UseDateBoundariesResult {
    minDate: Date | undefined;
    maxDate: Date | undefined;
}

/**
 * Hook to compute min and max date boundaries from either attributes or expressions
 * @param params - Configuration for min/max dates
 * @returns Computed min and max dates
 */
export const useDateBoundaries = (params: UseDateBoundariesParams): UseDateBoundariesResult => {
    const minDate = useMemo(() => {
        if (params.minDateType === "attribute" && params.minDate?.value) {
            return params.minDate.value;
        } else if (params.minDateType === "expression" && params.minDateExpression?.value) {
            return parseDateString(params.minDateExpression.value);
        }
        return undefined;
    }, [params.minDateType, params.minDate?.value, params.minDateExpression?.value]);

    const maxDate = useMemo(() => {
        if (params.maxDateType === "attribute" && params.maxDate?.value) {
            return params.maxDate.value;
        } else if (params.maxDateType === "expression" && params.maxDateExpression?.value) {
            return parseDateString(params.maxDateExpression.value);
        }
        return undefined;
    }, [params.maxDateType, params.maxDate?.value, params.maxDateExpression?.value]);

    return { minDate, maxDate };
};
