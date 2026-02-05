# Delorie-Dates Configuration Guide

## Quick Start Examples

### Example 1: Basic Date Picker
**Use Case**: Simple birthday selection

**Configuration**:
- Date Attribute: `Person.Birthday`
- Placeholder Text: "Select your birthday"
- Date Format: "MM/dd/yyyy"
- Show Icon: Yes
- Max Date: Today (to prevent future dates)

---

### Example 2: Date Range for Vacation Booking
**Use Case**: Book vacation dates

**Configuration**:
- Enable Range Selection: Yes
- Start Date Attribute: `Booking.StartDate`
- End Date Attribute: `Booking.EndDate`
- Min Date: Today
- Months Shown: 2
- Placeholder Text: "Select vacation dates"
- Close on Select: No (so users can select both dates)

---

### Example 3: Appointment Scheduler with Time
**Use Case**: Schedule an appointment with specific time

**Configuration**:
- Date Attribute: `Appointment.DateTime`
- Show Time Select: Yes
- Time Intervals: 15 (15-minute slots)
- Date Format: "MM/dd/yyyy h:mm aa"
- Min Date: Today
- Show Month Dropdown: Yes
- Show Year Dropdown: Yes

---

### Example 4: Time-Only Picker
**Use Case**: Select only time (e.g., work hours)

**Configuration**:
- Date Attribute: `Schedule.StartTime`
- Show Time Select Only: Yes
- Time Intervals: 30
- Date Format: "h:mm aa"
- Placeholder Text: "Select time"

---

### Example 5: Inline Calendar Widget
**Use Case**: Always visible calendar on dashboard

**Configuration**:
- Date Attribute: `Dashboard.SelectedDate`
- Inline Display: Yes
- Show Week Numbers: Yes
- Highlight Dates: Expression returning holidays
- Today Button: "Today"

---

### Example 6: Multi-Language Support
**Use Case**: Support different regions

**Configuration**:
- Locale: Dynamic based on user preference
- Date Format: Adjust based on locale
  - US: "MM/dd/yyyy"
  - Europe: "dd/MM/yyyy"
  - ISO: "yyyy-MM-dd"

---

### Example 7: Business Days Only
**Use Case**: Only allow weekday selection

**Configuration**:
- Exclude Dates: Microflow returning all weekend dates for the next year
- Min Date: Today
- Max Date: Today + 365 days
- Highlight Dates: Company holidays

---

### Example 8: Event Registration with Restrictions
**Use Case**: Register for events with limited availability

**Configuration**:
- Include Dates: Only dates when events are scheduled
- On Change Action: Check availability microflow
- Clearable: Yes
- Placeholder Text: "Choose event date"
- Calendar Class: "event-calendar"

---

### Example 9: Compact Form with Horizontal Labels
**Use Case**: Space-efficient form with labels to the left

**Configuration**:
- Label: "Start Date:"
- Label Position: Left
- Min Width: 200
- Max Width: 300
- Date Attribute: `Project.StartDate`
- Date Format: "MM/dd/yyyy"
- Placeholder Text: "mm/dd/yyyy"

**Why this works**: Horizontal layout is perfect for forms with many fields where vertical space is limited. The label appears inline with the input.

---

### Example 10: Wide Date Range for Reports
**Use Case**: Report filtering with large date range selector

**Configuration**:
- Label: "Report Period"
- Label Position: Above
- Enable Range Selection: Yes
- Start Date Attribute: `Report.StartDate`
- End Date Attribute: `Report.EndDate`
- Min Width: 350
- Max Width: 600
- Months Shown: 2
- Update on Close: Yes
- Placeholder Text: "Select date range for report"

**Why this works**: Wider input accommodates the full date range display (e.g., "01/01/2024 - 12/31/2024") without truncation. The vertical label keeps the form organized.

---

### Example 11: Mobile-Friendly Narrow Sidebar
**Use Case**: Date picker in a narrow sidebar or mobile layout

**Configuration**:
- Label: "Filter by Date"
- Label Position: Above
- Min Width: 180
- Max Width: 250
- Date Attribute: `Filter.Date`
- Date Format: "MM/dd/yy" (shorter format for narrow space)
- Show Icon: Yes
- With Portal: Yes (prevents clipping in narrow containers)

**Why this works**: Narrower widths fit better in sidebars. Portal rendering ensures the calendar popup doesn't get clipped.

---

### Example 12: Themed Date Picker with Custom Styling
**Use Case**: Branded date picker with company styling

**Configuration**:
- Label: "Appointment Date"
- Container CSS Class: "brand-datepicker-wrapper"
- Label CSS Class: "brand-label-bold"
- Input CSS Class: "brand-input-primary"
- Calendar CSS Class: "brand-calendar-theme"
- Date Attribute: `Appointment.Date`
- Show Icon: Yes
- Icon Position: Right

**CSS Styling** (add to your theme):
```css
.brand-datepicker-wrapper {
    margin: 1rem 0;
    padding: 0.5rem;
    background: #f8f9fa;
    border-radius: 8px;
}

.brand-label-bold {
    color: #004080;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 12px;
    letter-spacing: 0.5px;
}

.brand-input-primary {
    border: 2px solid #004080;
    border-radius: 6px;
    font-size: 16px;
    padding: 12px 40px 12px 16px;
}

.brand-input-primary:focus {
    border-color: #0066cc;
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
}

.brand-calendar-theme {
    border: 2px solid #004080;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

**Why this works**: Granular CSS class control allows complete visual customization without modifying widget code.

---

### Example 13: Icon on Left for RTL Languages
**Use Case**: Right-to-left language support (Arabic, Hebrew)

**Configuration**:
- Label: "تاريخ الحجز" (Booking Date in Arabic)
- Label Position: Above
- Date Attribute: `Booking.Date`
- Show Icon: Yes
- Icon Position: Left (more natural for RTL)
- Date Format: "dd/MM/yyyy"
- Locale: Based on user locale

**Why this works**: Left-positioned icon feels more natural when reading right-to-left. The icon position adapts to language direction.

---

### Example 14: Custom Icon with Font Awesome
**Use Case**: Using Font Awesome icons for visual consistency

**Configuration**:
- Label: "Event Date"
- Date Attribute: `Event.EventDate`
- Show Icon: Yes
- Custom Icon: `<i class="fas fa-calendar-check" style="color: #28a745;"></i>`
- Icon Position: Right

**Prerequisites**: Ensure Font Awesome is loaded in your Mendix app.

**Why this works**: Custom icons maintain brand consistency across your application. You can use any icon library or custom SVG.

---

### Example 15: Material Design Icon
**Use Case**: Material Design UI consistency

**Configuration**:
- Label: "Meeting Date"
- Container CSS Class: "material-datepicker"
- Input CSS Class: "material-input"
- Date Attribute: `Meeting.Date`
- Show Icon: Yes
- Custom Icon: `<span class="material-icons" style="font-size: 20px;">event</span>`
- Icon Position: Right

**CSS Styling**:
```css
.material-datepicker {
    font-family: 'Roboto', sans-serif;
}

.material-input {
    border: none;
    border-bottom: 2px solid #ccc;
    border-radius: 0;
    padding: 8px 40px 8px 0;
    transition: border-color 0.2s;
}

.material-input:focus {
    border-bottom-color: #6200ee;
    box-shadow: none;
}
```

**Why this works**: Combines custom icon with Material Design styling for a cohesive look.

---

### Example 16: Multi-Element Styling for Form Consistency
**Use Case**: Consistent styling across multiple date pickers in a form

**Configuration** (repeat for each date picker):
- Container CSS Class: "form-field-wrapper"
- Label CSS Class: "form-field-label"
- Input CSS Class: "form-field-input"
- Calendar CSS Class: "app-calendar-theme"

**CSS Styling** (applies to all date pickers):
```css
.form-field-wrapper {
    margin-bottom: 1.5rem;
}

.form-field-label {
    color: #495057;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 0.5rem;
}

.form-field-input {
    height: 44px;
    border: 1px solid #ced4da;
    border-radius: 4px;
    font-size: 15px;
}

.form-field-input:focus {
    border-color: #80bdff;
    outline: 0;
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.app-calendar-theme .react-datepicker__header {
    background-color: #007bff;
    color: white;
}

.app-calendar-theme .react-datepicker__current-month {
    color: white;
}
```

**Why this works**: Single CSS stylesheet creates visual consistency across all date pickers in your app.

---

## Date Format Patterns

Common patterns for the `dateFormat` property:

| Pattern | Example Output | Use Case |
|---------|---------------|----------|
| `MM/dd/yyyy` | 02/04/2026 | US standard |
| `dd/MM/yyyy` | 04/02/2026 | European standard |
| `yyyy-MM-dd` | 2026-02-04 | ISO standard |
| `MMM dd, yyyy` | Feb 04, 2026 | Written format |
| `MMMM do, yyyy` | February 4th, 2026 | Full written |
| `MM/dd/yyyy h:mm aa` | 02/04/2026 3:30 PM | US with time |
| `dd/MM/yyyy HH:mm` | 04/02/2026 15:30 | European with time |
| `h:mm aa` | 3:30 PM | Time only (12h) |
| `HH:mm` | 15:30 | Time only (24h) |
| `EEE, MMM dd` | Tue, Feb 04 | Day and date |

## Expression Examples

### Exclude Weekends (in Microflow)

```java
// Create empty string
$DateString = ''

// Loop through date range
// For each date, check if it's Saturday (6) or Sunday (0)
// If yes, add to string: $DateString + formatDateTime($Date, 'yyyy-MM-dd') + ','

// Return $DateString (trim last comma)
```

### Highlight Holidays

```java
// Return comma-separated ISO dates of holidays
'2026-01-01,2026-07-04,2026-12-25'
```

### Include Only Specific Days

```java
// Return only valid meeting days
'2026-02-05,2026-02-12,2026-02-19,2026-02-26'
```

## Styling Tips

### Custom CSS Classes

Add these to your theme:

```css
/* Make the input larger */
.large-date-picker input {
    font-size: 16px;
    padding: 12px 16px;
}

/* Custom calendar colors */
.blue-calendar .react-datepicker__day--selected {
    background-color: #0066cc !important;
}

/* Highlight weekends in calendar */
.blue-calendar .react-datepicker__day--weekend {
    color: #ff6b6b;
    font-weight: bold;
}
```

Then use in widget:
- CSS Class: "large-date-picker"
- Calendar CSS Class: "blue-calendar"

## Event Handling

### On Change Action
Triggered when user selects a date. Use for:
- Validation
- Auto-filling related fields
- Checking availability
- Calculating derived values

### On Calendar Open/Close
Use for:
- Analytics tracking
- Loading dynamic data
- Refreshing excluded/included dates
- Showing helper tooltips

## Performance Tips

1. **Limit Date Ranges**: Don't exclude thousands of dates; use `filterDate` logic in custom builds instead
2. **Expression Caching**: Cache exclude/include date calculations
3. **Inline vs Popup**: Use inline only when always visible; popup is more performant
4. **Month Display**: More months = more rendering; use 1-2 for best performance

## Accessibility Best Practices

1. Always set **Tab Index** for proper keyboard navigation
2. Use **Placeholder Text** to guide users
3. Enable **Close on Select** for better mobile UX
4. Use **Read Only** instead of **Disabled** when you want visible but not editable
5. Set **Auto Focus** only for primary date inputs
6. Enable **Show Week Numbers** for business applications

## Troubleshooting

### Issue: Dates not selectable
- Check **Min Date** and **Max Date** aren't too restrictive
- Verify **Include Dates** or **Exclude Dates** expressions
- Ensure **Editable** is not set to "Never"

### Issue: Calendar not appearing
- Check if **Inline** is accidentally enabled
- Verify no CSS is hiding the calendar
- Check z-index conflicts with other widgets

### Issue: Wrong locale/format
- Verify **Locale** setting matches user preference
- Check **Date Format** pattern is correct
- Ensure date-fns locale is supported

### Issue: Time not showing
- Enable **Show Time Select**
- Update **Date Format** to include time pattern
- Check **Time Intervals** is reasonable (1-60)

---

*For more examples and advanced configurations, visit the GitHub repository.*
