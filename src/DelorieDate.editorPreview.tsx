import { ReactElement, createElement } from "react";
import { DeloriesDatePreviewProps } from "../typings/DelorieDate";

export function preview(props: DeloriesDatePreviewProps): ReactElement {
    const isDisabled = props.readOnly || props.editable === "never";
    const className = `form-control ${props.className || ""}`.trim();

    // Calculate width based on selectsRange and user settings
    const defaultWidth = props.selectsRange ? 300 : 200;
    const minWidth = props.minWidth || defaultWidth;
    const maxWidth = props.maxWidth || (props.selectsRange ? 500 : 400);

    const isHorizontal = props.labelPosition === "left";
    const iconOnLeft = props.iconPosition === "left";

    // Dynamic placeholder based on mode
    const placeholder = props.placeholderText || (props.selectsRange ? "Select date range..." : "Select date...");

    // Sample date display with day of week
    const getSampleDateDisplay = () => {
        if (props.selectsRange) {
            const start = props.showDayOfWeek === "abbreviated" ? "Mon, 01/15/2024" : 
                         props.showDayOfWeek === "full" ? "Monday, 01/15/2024" : "01/15/2024";
            const end = props.showDayOfWeek === "abbreviated" ? "Tue, 02/20/2024" : 
                       props.showDayOfWeek === "full" ? "Tuesday, 02/20/2024" : "02/20/2024";
            return `${start} - ${end}`;
        } else {
            if (props.showDayOfWeek === "abbreviated") {
                return "Mon, 01/15/2024";
            } else if (props.showDayOfWeek === "full") {
                return "Monday, 01/15/2024";
            }
            return "01/15/2024";
        }
    };

    return (
        <div
            className={`delorie-date-preview ${props.containerClassName || ""}`.trim()}
            style={{
                display: "flex",
                flexDirection: isHorizontal ? "row" : "column",
                alignItems: isHorizontal ? "center" : "stretch",
                gap: isHorizontal ? "1rem" : "0",
                width: "100%"
            }}
        >
            {props.label && (
                <label
                    className={props.labelClassName || ""}
                    style={{
                        display: "block",
                        marginBottom: isHorizontal ? "0" : "0.5rem",
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "#333",
                        whiteSpace: isHorizontal ? "nowrap" : "normal",
                        flexShrink: isHorizontal ? 0 : 1
                    }}
                >
                    {props.label}
                </label>
            )}
            <div
                style={{
                    position: "relative",
                    display: "inline-block",
                    minWidth: `${minWidth}px`,
                    maxWidth: `${maxWidth}px`,
                    width: "100%",
                    flex: isHorizontal ? 1 : "auto"
                }}
            >
                <input
                    type="text"
                    value={getSampleDateDisplay()}
                    placeholder={placeholder}
                    disabled={isDisabled}
                    readOnly={true}
                    className={className}
                    style={{
                        width: "100%",
                        padding: "8px 12px",
                        paddingLeft: props.showIcon && iconOnLeft ? "35px" : "12px",
                        paddingRight: props.showIcon && !iconOnLeft ? "35px" : "12px",
                        fontSize: "14px",
                        border: "1px solid #ced4da",
                        borderRadius: "4px",
                        backgroundColor: isDisabled ? "#e9ecef" : "#fff",
                        opacity: isDisabled ? 0.6 : 1,
                        color: "#495057"
                    }}
                />
                {props.selectsRange && (
                    <span
                        style={{
                            position: "absolute",
                            top: "-8px",
                            left: "8px",
                            background: "#007bff",
                            color: "white",
                            fontSize: "10px",
                            padding: "2px 6px",
                            borderRadius: "3px",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.5px"
                        }}
                    >
                        Range
                    </span>
                )}
                {props.showIcon && (
                    <span
                        className="calendar-icon"
                        style={{
                            position: "absolute",
                            left: iconOnLeft ? "10px" : "auto",
                            right: iconOnLeft ? "auto" : "10px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            pointerEvents: "none",
                            fontSize: "16px"
                        }}
                    >
                        📅
                    </span>
                )}
            </div>
        </div>
    );
}

export function getPreviewCss(): string {
    return "";
}
