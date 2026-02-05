import { ReactElement, createElement, useCallback, useMemo } from "react";
import { DeloriesDateContainerProps } from "../typings/DelorieDate";
import DatePicker from "react-datepicker";

// Custom hooks
import { useDateSelection } from "./hooks/useDateSelection";
import { useDateBoundaries } from "./hooks/useDateBoundaries";

// Utilities
import { parseCommaSeparatedDates } from "./utils/dateParsers";
import { buildFinalDateFormat, formatWeekDay } from "./utils/dateFormatters";
import {
    buildContainerClass,
    buildInputClass,
    buildLabelClass,
    buildCalendarClass,
    calculateWidthDefaults,
    buildInputWrapperStyle
} from "./utils/classNameBuilders";

// Config and styles
import "./config/locales";
import "react-datepicker/dist/react-datepicker.css";
import "./ui/DelorieDate.css";

export function DelorieDate(props: DeloriesDateContainerProps): ReactElement {
    // Compute min/max date boundaries
    const { minDate, maxDate } = useDateBoundaries({
        minDateType: props.minDateType,
        minDate: props.minDate,
        minDateExpression: props.minDateExpression,
        maxDateType: props.maxDateType,
        maxDate: props.maxDate,
        maxDateExpression: props.maxDateExpression
    });

    // Determine if widget is editable
    const isEditable = useMemo(() => {
        if (props.editable === "never") {
            return false;
        }
        return props.dateAttribute.status === "available" && !props.dateAttribute.readOnly;
    }, [props.editable, props.dateAttribute.status, props.dateAttribute.readOnly]);

    // Manage date selection with updateOnClose support
    const dateSelection = useDateSelection({
        updateOnClose: props.updateOnClose,
        selectsRange: props.selectsRange,
        isEditable,
        dateAttribute: props.dateAttribute,
        startDateAttribute: props.startDateAttribute,
        endDateAttribute: props.endDateAttribute,
        onChangeAction: props.onChangeAction
    });

    // Parse comma-separated date strings to Date arrays
    const excludeDates = useMemo(
        () => parseCommaSeparatedDates(props.excludeDates?.value),
        [props.excludeDates?.value]
    );

    const includeDates = useMemo(
        () => parseCommaSeparatedDates(props.includeDates?.value),
        [props.includeDates?.value]
    );

    const highlightDates = useMemo(
        () => parseCommaSeparatedDates(props.highlightDates?.value),
        [props.highlightDates?.value]
    );

    // Build final date format with optional day of week prefix
    const finalDateFormat = useMemo(
        () => buildFinalDateFormat(props.dateFormat, props.dateFormatPreset, props.showDayOfWeek),
        [props.dateFormat, props.dateFormatPreset, props.showDayOfWeek]
    );

    // Handle calendar open
    const handleCalendarOpen = useCallback(() => {
        dateSelection.handleCalendarOpen();
        if (props.onCalendarOpenAction?.canExecute) {
            props.onCalendarOpenAction.execute();
        }
    }, [props.onCalendarOpenAction, dateSelection]);

    // Handle calendar close
    const handleCalendarClose = useCallback(() => {
        dateSelection.handleCalendarClose();
        if (props.onCalendarCloseAction?.canExecute) {
            props.onCalendarCloseAction.execute();
        }
    }, [props.onCalendarCloseAction, dateSelection]);

    // Weekday formatter
    const weekDayFormatter = useCallback(
        (nameOfDay: string): string => formatWeekDay(nameOfDay, props.weekDayFormat),
        [props.weekDayFormat]
    );

    // Calculate width based on selectsRange and user settings
    const { defaultMin, defaultMax } = calculateWidthDefaults(props.selectsRange);
    const minWidth = props.minWidth || defaultMin;
    const maxWidth = props.maxWidth || defaultMax;

    // Build CSS classes
    const containerClass = buildContainerClass(
        props.labelPosition,
        props.showIcon,
        props.iconPosition,
        props.containerClassName
    );

    const inputClassName = buildInputClass(isEditable, props.readOnly, props.class, props.className);

    const calendarClass = buildCalendarClass(props.calendarClassName);

    const labelClass = buildLabelClass(props.labelClassName);

    // Generate unique ID for accessibility
    const inputId = `${props.name}-input`;

    // Input wrapper style with width constraints
    const inputWrapperStyle = buildInputWrapperStyle(minWidth, maxWidth);

    // Custom icon component
    const customIconComponent = props.customIcon ? (
        <span dangerouslySetInnerHTML={{ __html: props.customIcon }} />
    ) : undefined;

    return (
        <div className={containerClass}>
            {props.label && (
                <label htmlFor={inputId} className={labelClass}>
                    {props.label}
                </label>
            )}
            <div className="delorie-date-input-wrapper" style={inputWrapperStyle}>
                <DatePicker
                    id={inputId}
                    // Date & Time Behavior
                    selected={dateSelection.getSelected() as Date}
                    onChange={dateSelection.handleChange as any}
                    minDate={minDate}
                    maxDate={maxDate}
                    excludeDates={excludeDates}
                    includeDates={includeDates}
                    showTimeSelect={props.showTimeSelect}
                    showTimeSelectOnly={props.showTimeSelectOnly}
                    timeIntervals={props.timeIntervals}
                    dateFormat={finalDateFormat}
                    locale={props.locale}
                    // UI & Display
                    placeholderText={props.placeholderText}
                    className={inputClassName}
                    calendarClassName={calendarClass}
                    inline={props.inline}
                    showIcon={props.showIcon}
                    icon={customIconComponent}
                    withPortal={props.withPortal}
                    showMonthDropdown={props.showMonthDropdown}
                    showYearDropdown={props.showYearDropdown}
                    scrollableYearDropdown={props.scrollableYearDropdown}
                    yearDropdownItemNumber={props.yearDropdownItemNumber}
                    // Range Selection
                    selectsRange={props.selectsRange}
                    startDate={props.startDateAttribute?.value}
                    endDate={props.endDateAttribute?.value}
                    // Accessibility & Interaction
                    disabled={!isEditable}
                    readOnly={props.readOnly}
                    shouldCloseOnSelect={props.shouldCloseOnSelect}
                    showWeekNumbers={props.showWeekNumbers}
                    isClearable={props.isClearable && isEditable}
                    autoFocus={props.autoFocus}
                    tabIndex={props.tabIndex}
                    // Advanced
                    highlightDates={highlightDates}
                    onCalendarOpen={handleCalendarOpen}
                    onCalendarClose={handleCalendarClose}
                    fixedHeight={props.fixedHeight}
                    showPopperArrow={props.showPopperArrow}
                    todayButton={props.todayButton || undefined}
                    formatWeekDay={weekDayFormatter}
                    monthsShown={props.monthsShown}
                    showPreviousMonths={props.showPreviousMonths}
                />
            </div>
        </div>
    );
}
