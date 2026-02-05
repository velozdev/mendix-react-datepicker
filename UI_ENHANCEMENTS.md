# UI Enhancements - Label Layout & Width Control

## New Features Added

### 1. Label Positioning

Users can now choose how the label appears relative to the date picker input:

#### **Above (Default)** - Vertical Layout
```
┌─────────────────────────┐
│ Label                   │
├─────────────────────────┤
│ [  Date Input Field  ]  │
└─────────────────────────┘
```
- Best for: Traditional forms, mobile layouts, accessibility
- Label is clearly separated and appears above the input
- Full width available for input

#### **Left** - Horizontal Layout
```
┌──────────┬────────────────────┐
│ Label:   │ [Date Input Field] │
└──────────┴────────────────────┘
```
- Best for: Compact forms, space-efficient designs, inline forms
- Label and input on same row
- Useful when vertical space is limited
- Label width automatically adjusts (nowrap)

**Configuration**: `labelPosition` property with values `top` or `left`

---

### 2. Smart Width Defaults

The widget automatically adjusts its width based on the selection mode:

| Mode | Default Min Width | Default Max Width |
|------|-------------------|-------------------|
| **Single Date** | 200px | 400px |
| **Date Range** | 300px | 500px |

**Why it matters**:
- Date ranges need more space to display "01/15/2024 - 02/28/2024"
- Single dates are narrower: "01/15/2024"
- Smart defaults work out-of-the-box without configuration

---

### 3. Configurable Width Constraints

Override the smart defaults for specific use cases:

#### **Minimum Width**
- Prevents the input from becoming too narrow
- Useful for maintaining consistent form layouts
- Example: Set all inputs to 250px minimum for visual alignment

#### **Maximum Width**
- Constrains the input on wide screens
- Prevents awkwardly stretched inputs
- Example: Limit to 350px in a sidebar

**Configuration**: `minWidth` and `maxWidth` properties (integers in pixels)

---

## Use Case Examples

### Use Case 1: Narrow Sidebar Filter
```
Label: "Filter by Date"
Label Position: Above
Min Width: 180px
Max Width: 250px
With Portal: Yes (prevents clipping)
```
→ Perfect for mobile or sidebar layouts

### Use Case 2: Wide Report Date Range
```
Label: "Report Period"
Label Position: Above
Enable Range Selection: Yes
Min Width: 350px
Max Width: 600px
Months Shown: 2
```
→ Accommodates full date range display without truncation

### Use Case 3: Compact Horizontal Form
```
Label: "Start Date:"
Label Position: Left
Min Width: 200px
Max Width: 300px
```
→ Space-efficient design with labels inline

### Use Case 4: Responsive Default
```
Label: "Appointment Date"
Label Position: Above
(Use default widths)
```
→ Automatically sized: 200-400px for date, 300-500px for range

---

## Technical Implementation

### XML Configuration
```xml
<property key="labelPosition" type="enumeration" defaultValue="top">
    <enumerationValues>
        <enumerationValue key="top">Above</enumerationValue>
        <enumerationValue key="left">Left</enumerationValue>
    </enumerationValues>
</property>

<property key="minWidth" type="integer" defaultValue="200">
    <caption>Minimum Width (px)</caption>
</property>

<property key="maxWidth" type="integer" defaultValue="400">
    <caption>Maximum Width (px)</caption>
</property>
```

### CSS Classes
- `.delorie-date-vertical` - Label above input (flex-direction: column)
- `.delorie-date-horizontal` - Label left of input (flex-direction: row)
- `.delorie-date-input-wrapper` - Wrapper with width constraints

### React Component Logic
```typescript
// Calculate width based on selectsRange and user settings
const defaultWidth = props.selectsRange ? 300 : 200;
const minWidth = props.minWidth || defaultWidth;
const maxWidth = props.maxWidth || (props.selectsRange ? 500 : 400);

// Apply to input wrapper
const inputWrapperStyle = {
    minWidth: `${minWidth}px`,
    maxWidth: `${maxWidth}px`,
    width: "100%"
};
```

---

## Benefits

✅ **Accessibility**: Both label positions maintain proper `htmlFor` linking for screen readers

✅ **Flexibility**: Designers can choose the layout that best fits their form design

✅ **Smart Defaults**: Works great without configuration for 80% of use cases

✅ **Responsive**: Min/max width constraints prevent awkward sizing on different screen sizes

✅ **Range-Aware**: Automatically provides more space for date range selections

✅ **Backward Compatible**: Defaults to vertical layout if not specified

---

## Editor Preview

The Studio/Studio Pro preview automatically reflects:
- Label position (horizontal vs vertical)
- Width constraints (min/max)
- Smart defaults based on range selection mode

This gives developers immediate visual feedback when configuring the widget.
