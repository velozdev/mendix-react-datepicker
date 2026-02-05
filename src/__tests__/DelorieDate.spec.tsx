/**
 * Tests for the DelorieDate widget, focusing on the unique "updateOnClose" feature
 */
import { createElement } from "react";
import { DelorieDate } from "../DelorieDate";
import { DeloriesDateContainerProps } from "../../typings/DelorieDate";
import { EditableValue, ActionValue } from "mendix";
import { shallow, ShallowWrapper } from "enzyme";

describe("DelorieDate - Update on Close Feature", () => {
    let defaultProps: DeloriesDateContainerProps;
    let mockDateAttribute: EditableValue<Date>;
    let mockStartDateAttribute: EditableValue<Date>;
    let mockEndDateAttribute: EditableValue<Date>;
    let mockOnChangeAction: ActionValue;
    let mockSetValue: jest.Mock;
    let mockStartSetValue: jest.Mock;
    let mockEndSetValue: jest.Mock;
    let mockOnChangeExecute: jest.Mock;

    beforeEach(() => {
        mockSetValue = jest.fn();
        mockStartSetValue = jest.fn();
        mockEndSetValue = jest.fn();
        mockOnChangeExecute = jest.fn();

        mockDateAttribute = {
            value: undefined,
            displayValue: "",
            status: "available",
            readOnly: false,
            validation: undefined,
            setValue: mockSetValue
        } as unknown as EditableValue<Date>;

        mockStartDateAttribute = {
            ...mockDateAttribute,
            setValue: mockStartSetValue
        } as unknown as EditableValue<Date>;

        mockEndDateAttribute = {
            ...mockDateAttribute,
            setValue: mockEndSetValue
        } as unknown as EditableValue<Date>;

        mockOnChangeAction = {
            canExecute: true,
            isExecuting: false,
            execute: mockOnChangeExecute
        } as ActionValue;

        defaultProps = {
            name: "delorieDate",
            class: "delorie-date",
            tabIndex: 0,
            dateAttribute: mockDateAttribute,
            minDateType: "none",
            maxDateType: "none",
            showTimeSelect: false,
            showTimeSelectOnly: false,
            timeIntervals: 30,
            dateFormatPreset: "us_standard",
            showDayOfWeek: "abbreviated",
            locale: "enUS",
            label: "Date",
            labelPosition: "top",
            minWidth: 200,
            maxWidth: 400,
            placeholderText: "Select date...",
            inline: false,
            showIcon: true,
            iconPosition: "right",
            withPortal: false,
            showMonthDropdown: false,
            showYearDropdown: false,
            scrollableYearDropdown: false,
            yearDropdownItemNumber: 10,
            selectsRange: false,
            editable: "default",
            readOnly: false,
            shouldCloseOnSelect: true,
            showWeekNumbers: false,
            isClearable: true,
            autoFocus: false,
            updateOnClose: false,
            fixedHeight: false,
            showPopperArrow: true,
            weekDayFormat: "short",
            monthsShown: 1,
            showPreviousMonths: false
        };
    });

    describe("Rendering", () => {
        it("renders without crashing", () => {
            const component = shallow(<DelorieDate {...defaultProps} />);
            expect(component).toBeDefined();
        });

        it("renders DatePicker component", () => {
            const component = shallow(<DelorieDate {...defaultProps} />);
            expect(component.find("DatePicker").exists()).toBe(true);
        });
    });

    describe("updateOnClose = false (default behavior)", () => {
        it("calls setValue immediately on date change", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={false} />);
            const datePicker = component.find("DatePicker");
            const testDate = new Date(2026, 1, 15);

            datePicker.prop("onChange")(testDate);

            expect(mockSetValue).toHaveBeenCalledWith(testDate);
        });

        it("triggers onChange action immediately", () => {
            const component = shallow(
                <DelorieDate {...defaultProps} updateOnClose={false} onChangeAction={mockOnChangeAction} />
            );
            const datePicker = component.find("DatePicker");
            const testDate = new Date(2026, 1, 15);

            datePicker.prop("onChange")(testDate);

            expect(mockOnChangeExecute).toHaveBeenCalled();
        });

        it("clears date immediately", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={false} isClearable={true} />);
            const datePicker = component.find("DatePicker");

            datePicker.prop("onChange")(null);

            expect(mockSetValue).toHaveBeenCalledWith(undefined);
        });
    });

    describe("updateOnClose = true (deferred updates)", () => {
        it("does NOT call setValue immediately on date change", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");
            const testDate = new Date(2026, 1, 15);

            datePicker.prop("onChange")(testDate);

            expect(mockSetValue).not.toHaveBeenCalled();
        });

        it("does NOT trigger onChange action immediately", () => {
            const component = shallow(
                <DelorieDate {...defaultProps} updateOnClose={true} onChangeAction={mockOnChangeAction} />
            );
            const datePicker = component.find("DatePicker");
            const testDate = new Date(2026, 1, 15);

            datePicker.prop("onChange")(testDate);

            expect(mockOnChangeExecute).not.toHaveBeenCalled();
        });

        it("calls setValue when calendar closes", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");
            const testDate = new Date(2026, 1, 15);

            datePicker.prop("onChange")(testDate);
            expect(mockSetValue).not.toHaveBeenCalled();

            datePicker.prop("onCalendarClose")();

            expect(mockSetValue).toHaveBeenCalledWith(testDate);
        });

        it("triggers onChange action when calendar closes", () => {
            const component = shallow(
                <DelorieDate {...defaultProps} updateOnClose={true} onChangeAction={mockOnChangeAction} />
            );
            const datePicker = component.find("DatePicker");
            const testDate = new Date(2026, 1, 15);

            datePicker.prop("onChange")(testDate);
            datePicker.prop("onCalendarClose")();

            expect(mockOnChangeExecute).toHaveBeenCalled();
        });

        it("handles closing without making a selection", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");

            datePicker.prop("onCalendarClose")();

            expect(mockSetValue).not.toHaveBeenCalled();
        });

        it("allows changing selection multiple times before closing", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");
            const date1 = new Date(2026, 1, 15);
            const date2 = new Date(2026, 1, 20);

            datePicker.prop("onChange")(date1);
            datePicker.prop("onChange")(date2);
            datePicker.prop("onCalendarClose")();

            expect(mockSetValue).toHaveBeenCalledTimes(1);
            expect(mockSetValue).toHaveBeenCalledWith(date2);
        });

        it("defers clear action until close", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} isClearable={true} />);
            const datePicker = component.find("DatePicker");

            datePicker.prop("onChange")(null);
            expect(mockSetValue).not.toHaveBeenCalled();

            datePicker.prop("onCalendarClose")();

            expect(mockSetValue).toHaveBeenCalledWith(undefined);
        });
    });

    describe("Range Selection with updateOnClose", () => {
        beforeEach(() => {
            defaultProps.selectsRange = true;
            defaultProps.startDateAttribute = mockStartDateAttribute;
            defaultProps.endDateAttribute = mockEndDateAttribute;
        });

        it("does NOT update range attributes during selection", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");
            const startDate = new Date(2026, 1, 15);
            const endDate = new Date(2026, 1, 20);

            datePicker.prop("onChange")([startDate, endDate]);

            expect(mockStartSetValue).not.toHaveBeenCalled();
            expect(mockEndSetValue).not.toHaveBeenCalled();
        });

        it("updates both range attributes when calendar closes", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");
            const startDate = new Date(2026, 1, 15);
            const endDate = new Date(2026, 1, 20);

            datePicker.prop("onChange")([startDate, endDate]);
            datePicker.prop("onCalendarClose")();

            expect(mockStartSetValue).toHaveBeenCalledWith(startDate);
            expect(mockEndSetValue).toHaveBeenCalledWith(endDate);
        });

        it("handles partial range selection (only start date)", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");
            const startDate = new Date(2026, 1, 15);

            datePicker.prop("onChange")([startDate, null]);
            datePicker.prop("onCalendarClose")();

            expect(mockStartSetValue).toHaveBeenCalledWith(startDate);
            expect(mockEndSetValue).not.toHaveBeenCalled();
        });

        it("allows changing range multiple times before closing", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");
            const range1Start = new Date(2026, 1, 15);
            const range1End = new Date(2026, 1, 18);
            const range2Start = new Date(2026, 1, 20);
            const range2End = new Date(2026, 1, 25);

            datePicker.prop("onChange")([range1Start, range1End]);
            datePicker.prop("onChange")([range2Start, range2End]);
            datePicker.prop("onCalendarClose")();

            expect(mockStartSetValue).toHaveBeenCalledTimes(1);
            expect(mockEndSetValue).toHaveBeenCalledTimes(1);
            expect(mockStartSetValue).toHaveBeenCalledWith(range2Start);
            expect(mockEndSetValue).toHaveBeenCalledWith(range2End);
        });
    });

    describe("Callback Actions with updateOnClose", () => {
        it("calls onCalendarCloseAction even without date changes", () => {
            const mockCloseAction = {
                canExecute: true,
                isExecuting: false,
                execute: jest.fn()
            } as ActionValue;

            const component = shallow(
                <DelorieDate {...defaultProps} updateOnClose={true} onCalendarCloseAction={mockCloseAction} />
            );
            const datePicker = component.find("DatePicker");

            datePicker.prop("onCalendarClose")();

            expect(mockCloseAction.execute).toHaveBeenCalled();
        });

        it("calls both onChange and onCalendarClose actions in correct order", () => {
            const mockCloseAction = {
                canExecute: true,
                isExecuting: false,
                execute: jest.fn()
            } as ActionValue;

            const executionOrder: string[] = [];
            mockOnChangeExecute.mockImplementation(() => executionOrder.push("onChange"));
            mockCloseAction.execute = jest.fn(() => executionOrder.push("onClose"));

            const component = shallow(
                <DelorieDate
                    {...defaultProps}
                    updateOnClose={true}
                    onChangeAction={mockOnChangeAction}
                    onCalendarCloseAction={mockCloseAction}
                />
            );
            const datePicker = component.find("DatePicker");
            const testDate = new Date(2026, 1, 15);

            datePicker.prop("onChange")(testDate);
            datePicker.prop("onCalendarClose")();

            expect(executionOrder).toEqual(["onChange", "onClose"]);
        });
    });

    describe("Disabled and ReadOnly States", () => {
        it("renders correctly when disabled", () => {
            defaultProps.editable = "never";
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} />);
            const datePicker = component.find("DatePicker");

            expect(datePicker.prop("disabled")).toBe(true);
        });

        it("renders correctly when readOnly", () => {
            const component = shallow(<DelorieDate {...defaultProps} updateOnClose={true} readOnly={true} />);
            const datePicker = component.find("DatePicker");

            expect(datePicker.prop("readOnly")).toBe(true);
        });
    });
});
