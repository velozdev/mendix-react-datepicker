/**
 * This file was generated from DelorieDate.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix UI Content Team
 */
import { CSSProperties } from "react";
import { ActionValue, DynamicValue, EditableValue } from "mendix";

export type LocaleEnum = "enUS" | "enGB" | "es" | "fr" | "de" | "nl" | "it" | "pt" | "ja" | "zh";

export type EditableEnum = "default" | "never";

export type WeekDayFormatEnum = "narrow" | "short" | "long";

export type LabelPositionEnum = "top" | "left";

export type IconPositionEnum = "left" | "right";

export type ShowDayOfWeekEnum = "none" | "abbreviated" | "full";

export type DateFormatPresetEnum = 
    | "us_standard" 
    | "us_with_time" 
    | "us_24h_time" 
    | "european" 
    | "european_with_time" 
    | "iso" 
    | "iso_with_time" 
    | "written_short" 
    | "written_full" 
    | "written_with_day" 
    | "written_full_day" 
    | "time_12h" 
    | "time_24h";

export type MinMaxDateTypeEnum = "none" | "attribute" | "expression";

export interface DeloriesDateContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;

    // Date & Time Behavior
    dateAttribute: EditableValue<Date>;
    minDateType: MinMaxDateTypeEnum;
    minDate?: EditableValue<Date>;
    minDateExpression?: DynamicValue<string>;
    maxDateType: MinMaxDateTypeEnum;
    maxDate?: EditableValue<Date>;
    maxDateExpression?: DynamicValue<string>;
    showTimeSelect: boolean;
    showTimeSelectOnly: boolean;
    timeIntervals: number;
    dateFormatPreset: DateFormatPresetEnum;
    dateFormat?: string;
    showDayOfWeek: ShowDayOfWeekEnum;
    locale: LocaleEnum;
    excludeDates?: DynamicValue<string>;
    includeDates?: DynamicValue<string>;

    // UI & Display
    label: string;
    labelPosition: LabelPositionEnum;
    minWidth: number;
    maxWidth: number;
    placeholderText: string;
    containerClassName?: string;
    labelClassName?: string;
    className?: string;
    calendarClassName?: string;
    inline: boolean;
    showIcon: boolean;
    iconPosition: IconPositionEnum;
    customIcon?: string;
    withPortal: boolean;
    showMonthDropdown: boolean;
    showYearDropdown: boolean;
    scrollableYearDropdown: boolean;
    yearDropdownItemNumber: number;

    // Range Selection
    selectsRange: boolean;
    startDateAttribute?: EditableValue<Date>;
    endDateAttribute?: EditableValue<Date>;

    // Accessibility & Interaction
    editable: EditableEnum;
    readOnly: boolean;
    shouldCloseOnSelect: boolean;
    showWeekNumbers: boolean;
    isClearable: boolean;
    autoFocus: boolean;

    // Advanced
    highlightDates?: DynamicValue<string>;
    onChangeAction?: ActionValue;
    onCalendarOpenAction?: ActionValue;
    onCalendarCloseAction?: ActionValue;
    updateOnClose: boolean;
    fixedHeight: boolean;
    showPopperArrow: boolean;
    todayButton?: string;
    weekDayFormat: WeekDayFormatEnum;
    monthsShown: number;
    showPreviousMonths: boolean;
}

export interface DeloriesDatePreviewProps {
    className: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;

    // Date & Time Behavior
    dateAttribute: string;
    minDateType: MinMaxDateTypeEnum;
    minDate: string;
    minDateExpression: string;
    maxDateType: MinMaxDateTypeEnum;
    maxDate: string;
    maxDateExpression: string;
    showTimeSelect: boolean;
    showTimeSelectOnly: boolean;
    timeIntervals: number | null;
    dateFormatPreset: DateFormatPresetEnum;
    dateFormat: string;
    showDayOfWeek: ShowDayOfWeekEnum;
    locale: LocaleEnum;
    excludeDates: string;
    includeDates: string;

    // UI & Display
    label: string;
    labelPosition: LabelPositionEnum;
    minWidth: number | null;
    maxWidth: number | null;
    placeholderText: string;
    containerClassName: string;
    labelClassName: string;
    calendarClassName: string;
    inline: boolean;
    showIcon: boolean;
    iconPosition: IconPositionEnum;
    customIcon: string;
    withPortal: boolean;
    withPortal: boolean;
    showMonthDropdown: boolean;
    showYearDropdown: boolean;
    scrollableYearDropdown: boolean;
    yearDropdownItemNumber: number | null;

    // Range Selection
    selectsRange: boolean;
    startDateAttribute: string;
    endDateAttribute: string;

    // Accessibility & Interaction
    editable: EditableEnum;
    shouldCloseOnSelect: boolean;
    showWeekNumbers: boolean;
    isClearable: boolean;
    autoFocus: boolean;

    // Advanced
    highlightDates: string;
    onChangeAction: {} | null;
    onCalendarOpenAction: {} | null;
    onCalendarCloseAction: {} | null;
    updateOnClose: boolean;
    fixedHeight: boolean;
    showPopperArrow: boolean;
    todayButton: string;
    weekDayFormat: WeekDayFormatEnum;
    monthsShown: number | null;
    showPreviousMonths: boolean;
}
