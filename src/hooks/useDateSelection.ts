/**
 * Custom hook for managing date selection with support for updateOnClose
 */
import { useState, useRef, useCallback } from "react";
import { EditableValue, ActionValue } from "mendix";
import { isDateArray, isSingleDate } from "../utils/typeGuards";

export interface UseDateSelectionParams {
    updateOnClose: boolean;
    selectsRange: boolean;
    isEditable: boolean;
    dateAttribute: EditableValue<Date>;
    startDateAttribute?: EditableValue<Date>;
    endDateAttribute?: EditableValue<Date>;
    onChangeAction?: ActionValue;
}

export interface UseDateSelectionResult {
    handleChange: (date: Date | [Date | null, Date | null] | null) => void;
    handleCalendarOpen: () => void;
    handleCalendarClose: () => void;
    getSelected: () => Date | [Date | null, Date | null] | null | undefined;
}

/**
 * Hook to manage date selection state and behavior
 * Supports both immediate updates and deferred updates (updateOnClose)
 * @param params - Configuration for date selection behavior
 * @returns Handlers and state getters for date selection
 */
export const useDateSelection = (params: UseDateSelectionParams): UseDateSelectionResult => {
    const [tempDate, setTempDate] = useState<Date | [Date | null, Date | null] | null | undefined>(undefined);
    const isCalendarOpen = useRef(false);

    /**
     * Commit a date change to the Mendix attribute(s)
     */
    const commitDateChange = useCallback(
        (date: Date | [Date | null, Date | null] | null) => {
            if (params.selectsRange && isDateArray(date)) {
                // Handle range selection
                const [start, end] = date;
                if (params.startDateAttribute && start) {
                    params.startDateAttribute.setValue(start);
                }
                if (params.endDateAttribute && end) {
                    params.endDateAttribute.setValue(end);
                }
            } else if (isSingleDate(date)) {
                // Handle single date selection
                params.dateAttribute.setValue(date);
            } else if (date === null) {
                // Clear selection
                params.dateAttribute.setValue(undefined);
            }

            // Execute onChange action
            if (params.onChangeAction?.canExecute) {
                params.onChangeAction.execute();
            }
        },
        [
            params.selectsRange,
            params.dateAttribute,
            params.startDateAttribute,
            params.endDateAttribute,
            params.onChangeAction
        ]
    );

    /**
     * Handle date change from DatePicker
     */
    const handleChange = useCallback(
        (date: Date | [Date | null, Date | null] | null) => {
            if (!params.isEditable) {
                return;
            }

            // If updateOnClose is enabled, store the date temporarily
            if (params.updateOnClose) {
                setTempDate(date);
                return;
            }

            // Otherwise, update immediately
            commitDateChange(date);
        },
        [params.isEditable, params.updateOnClose, commitDateChange]
    );

    /**
     * Handle calendar open event
     */
    const handleCalendarOpen = useCallback(() => {
        isCalendarOpen.current = true;
    }, []);

    /**
     * Handle calendar close event
     */
    const handleCalendarClose = useCallback(() => {
        isCalendarOpen.current = false;

        // If updateOnClose is enabled, commit the temporary date now
        if (params.updateOnClose && tempDate !== undefined) {
            commitDateChange(tempDate);
            // Reset temp date
            setTempDate(undefined);
        }
    }, [params.updateOnClose, tempDate, commitDateChange]);

    /**
     * Get the currently selected date(s)
     * Returns temp date if calendar is open with updateOnClose enabled
     */
    const getSelected = useCallback((): Date | [Date | null, Date | null] | null | undefined => {
        // If updateOnClose is enabled and we have a temp date while calendar is open, use it for display
        if (params.updateOnClose && isCalendarOpen.current && tempDate !== undefined) {
            return tempDate;
        }

        // Otherwise use the actual attribute values
        if (params.selectsRange) {
            const start = params.startDateAttribute?.value || null;
            const end = params.endDateAttribute?.value || null;
            return [start, end];
        }
        return params.dateAttribute.value;
    }, [
        params.updateOnClose,
        params.selectsRange,
        params.dateAttribute.value,
        params.startDateAttribute?.value,
        params.endDateAttribute?.value,
        tempDate
    ]);

    return {
        handleChange,
        handleCalendarOpen,
        handleCalendarClose,
        getSelected
    };
};
