/**
 * This file was generated from DelorieDate.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { CSSProperties } from "react";
import { ActionValue, DynamicValue, EditableValue } from "mendix";

export type MinDateTypeEnum = "none" | "attribute" | "expression";

export type MaxDateTypeEnum = "none" | "attribute" | "expression";

export type DateFormatPresetEnum = "us_standard" | "us_with_time" | "us_24h_time" | "european" | "european_with_time" | "iso" | "iso_with_time" | "written_short" | "written_full" | "written_with_day" | "written_full_day" | "time_12h" | "time_24h";

export type ShowDayOfWeekEnum = "none" | "abbreviated" | "full";

export type LocaleEnum = "enUS" | "enGB" | "es" | "fr" | "de" | "nl" | "it" | "pt" | "ja" | "zh";

export type LabelPositionEnum = "top" | "left";

export type IconPositionEnum = "left" | "right";

export type EditableEnum = "default" | "never";

export type WeekDayFormatEnum = "narrow" | "short" | "long";

export interface DelorieDateContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    dateAttribute: EditableValue<Date>;
    minDateType: MinDateTypeEnum;
    minDate?: EditableValue<Date>;
    minDateExpression?: DynamicValue<string>;
    maxDateType: MaxDateTypeEnum;
    maxDate?: EditableValue<Date>;
    maxDateExpression?: DynamicValue<string>;
    showTimeSelect: boolean;
    showTimeSelectOnly: boolean;
    timeIntervals: number;
    dateFormatPreset: DateFormatPresetEnum;
    dateFormat: string;
    showDayOfWeek: ShowDayOfWeekEnum;
    locale: LocaleEnum;
    excludeDates?: DynamicValue<string>;
    includeDates?: DynamicValue<string>;
    label: string;
    labelPosition: LabelPositionEnum;
    minWidth: number;
    maxWidth: number;
    placeholderText: string;
    containerClassName: string;
    labelClassName: string;
    className: string;
    calendarClassName: string;
    inline: boolean;
    showIcon: boolean;
    iconPosition: IconPositionEnum;
    customIcon: string;
    withPortal: boolean;
    showMonthDropdown: boolean;
    showYearDropdown: boolean;
    scrollableYearDropdown: boolean;
    yearDropdownItemNumber: number;
    selectsRange: boolean;
    startDateAttribute?: EditableValue<Date>;
    endDateAttribute?: EditableValue<Date>;
    editable: EditableEnum;
    readOnly: boolean;
    shouldCloseOnSelect: boolean;
    showWeekNumbers: boolean;
    isClearable: boolean;
    autoFocus: boolean;
    highlightDates?: DynamicValue<string>;
    onChangeAction?: ActionValue;
    onCalendarOpenAction?: ActionValue;
    onCalendarCloseAction?: ActionValue;
    updateOnClose: boolean;
    fixedHeight: boolean;
    showPopperArrow: boolean;
    todayButton: string;
    weekDayFormat: WeekDayFormatEnum;
    monthsShown: number;
    showPreviousMonths: boolean;
}

export interface DelorieDatePreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    dateAttribute: string;
    minDateType: MinDateTypeEnum;
    minDate: string;
    minDateExpression: string;
    maxDateType: MaxDateTypeEnum;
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
    label: string;
    labelPosition: LabelPositionEnum;
    minWidth: number | null;
    maxWidth: number | null;
    placeholderText: string;
    containerClassName: string;
    labelClassName: string;
    className: string;
    calendarClassName: string;
    inline: boolean;
    showIcon: boolean;
    iconPosition: IconPositionEnum;
    customIcon: string;
    withPortal: boolean;
    showMonthDropdown: boolean;
    showYearDropdown: boolean;
    scrollableYearDropdown: boolean;
    yearDropdownItemNumber: number | null;
    selectsRange: boolean;
    startDateAttribute: string;
    endDateAttribute: string;
    editable: EditableEnum;
    readOnly: boolean;
    shouldCloseOnSelect: boolean;
    showWeekNumbers: boolean;
    isClearable: boolean;
    autoFocus: boolean;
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
