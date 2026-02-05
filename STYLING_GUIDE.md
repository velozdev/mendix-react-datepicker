# Delorie-Dates Styling & Customization Guide

## Overview

Delorie-Dates provides granular control over styling through multiple CSS class properties and icon customization options. This guide explains how to leverage these features for complete visual control.

---

## CSS Class Architecture

The widget exposes **four separate CSS class properties** for precise styling control:

### 1. Container CSS Class
**Applied to**: The outermost wrapper `<div>` element

**Purpose**: 
- Overall positioning and layout
- Outer margins and padding
- Background styling for the entire widget
- Flex/grid positioning within parent containers

**Example Use Cases**:
```css
/* Add background and spacing */
.custom-datepicker-container {
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 8px;
    margin: 1.5rem 0;
}

/* Grid layout positioning */
.form-grid-item {
    grid-column: span 2;
}

/* Responsive behavior */
.mobile-datepicker {
    width: 100%;
    max-width: 100%;
}
```

---

### 2. Label CSS Class
**Applied to**: The `<label>` element

**Purpose**:
- Label typography (font, size, weight, color)
- Label-specific spacing
- Required field indicators
- Accessibility enhancements

**Example Use Cases**:
```css
/* Bold required field labels */
.required-field-label {
    font-weight: 700;
    color: #004080;
}

.required-field-label::after {
    content: " *";
    color: #dc3545;
}

/* Uppercase labels for forms */
.form-label-caps {
    text-transform: uppercase;
    font-size: 12px;
    letter-spacing: 0.5px;
    color: #6c757d;
}

/* Icon before label */
.icon-label::before {
    content: "📅 ";
    margin-right: 4px;
}
```

---

### 3. Input CSS Class
**Applied to**: The date input `<input>` element

**Purpose**:
- Input field appearance (border, background, padding)
- Focus states
- Input-specific sizing
- Validation state styling

**Example Use Cases**:
```css
/* Material Design style */
.material-input {
    border: none;
    border-bottom: 2px solid #ccc;
    border-radius: 0;
    padding: 8px 0;
    transition: border-color 0.2s;
}

.material-input:focus {
    border-bottom-color: #6200ee;
    box-shadow: none;
}

/* Large touch-friendly input */
.touch-input {
    height: 56px;
    font-size: 18px;
    padding: 16px;
    border-radius: 8px;
}

/* Validation states */
.input-error {
    border-color: #dc3545 !important;
    background-color: #f8d7da;
}

.input-success {
    border-color: #28a745 !important;
}
```

---

### 4. Calendar CSS Class
**Applied to**: The calendar popup element

**Purpose**:
- Calendar popup appearance
- Date cell styling
- Header/footer customization
- z-index and positioning

**Example Use Cases**:
```css
/* Dark theme calendar */
.dark-calendar {
    background: #2d2d2d;
    border: 1px solid #444;
    color: #fff;
}

.dark-calendar .react-datepicker__header {
    background: #1a1a1a;
    border-bottom: 1px solid #444;
}

.dark-calendar .react-datepicker__day {
    color: #fff;
}

.dark-calendar .react-datepicker__day:hover {
    background: #404040;
}

.dark-calendar .react-datepicker__day--selected {
    background: #007bff;
}

/* Elevated calendar (higher z-index) */
.elevated-calendar {
    z-index: 9999;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

/* Compact calendar */
.compact-calendar .react-datepicker__day {
    margin: 0.1rem;
    width: 1.5rem;
    line-height: 1.5rem;
}
```

---

## Icon Customization

### Icon Position

Control whether the calendar icon appears on the **left** or **right** side of the input.

**Configuration**:
- **Icon Position**: `Left` or `Right` (default)

**Automatic Behavior**:
- Input padding automatically adjusts based on icon position
- Left position: Input gets `padding-left: 35px`
- Right position: Input gets `padding-right: 35px`

**Use Cases**:
- **Right (Default)**: Standard for LTR languages (English, Spanish, French, etc.)
- **Left**: Better for RTL languages (Arabic, Hebrew) or custom design preferences

---

### Custom Icon

Replace the default calendar icon with your own SVG, icon font, or HTML markup.

**Property**: `Custom Icon (SVG/HTML)`

**Supported Formats**:
1. **SVG Code**
2. **Icon Font Classes** (Font Awesome, Material Icons, etc.)
3. **HTML Elements**
4. **Unicode/Emoji** (though not recommended for accessibility)

---

#### Example 1: Font Awesome Icon

```html
<i class="fas fa-calendar-alt"></i>
```

**Styled version**:
```html
<i class="fas fa-calendar-alt" style="color: #007bff; font-size: 18px;"></i>
```

---

#### Example 2: Material Icons

```html
<span class="material-icons">event</span>
```

**Styled version**:
```html
<span class="material-icons" style="color: #6200ee; font-size: 20px;">event</span>
```

---

#### Example 3: Custom SVG

```html
<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM2 3.5v1.25h12V3.5a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1zm12 2.25H2V14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V5.75z"/>
</svg>
```

**Colored SVG**:
```html
<svg width="18" height="18" viewBox="0 0 16 16">
  <path fill="#28a745" d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5z"/>
</svg>
```

---

#### Example 4: Multiple Elements (Icon + Badge)

```html
<span style="position: relative; display: inline-block;">
  <i class="fas fa-calendar"></i>
  <span style="position: absolute; top: -4px; right: -4px; background: red; border-radius: 50%; width: 8px; height: 8px;"></span>
</span>
```

---

## Complete Styling Examples

### Example 1: Corporate Branding

**Widget Configuration**:
```
Container CSS Class: brand-datepicker
Label CSS Class: brand-label
Input CSS Class: brand-input
Calendar CSS Class: brand-calendar
Icon Position: Right
Custom Icon: <i class="fas fa-calendar-alt" style="color: #004080;"></i>
```

**CSS**:
```css
.brand-datepicker {
    background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.brand-label {
    color: #004080;
    font-weight: 700;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 0.5rem;
}

.brand-input {
    border: 2px solid #004080;
    border-radius: 6px;
    padding: 12px 40px 12px 16px;
    font-size: 16px;
    font-weight: 500;
    color: #004080;
    background: white;
    transition: all 0.2s ease;
}

.brand-input:focus {
    border-color: #0066cc;
    box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.1);
    outline: none;
}

.brand-calendar {
    border: 2px solid #004080;
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0, 64, 128, 0.2);
}

.brand-calendar .react-datepicker__header {
    background: #004080;
    border-bottom: none;
}

.brand-calendar .react-datepicker__current-month,
.brand-calendar .react-datepicker__day-name {
    color: white;
}

.brand-calendar .react-datepicker__day--selected {
    background: #0066cc;
}

.brand-calendar .react-datepicker__day:hover {
    background: rgba(0, 102, 204, 0.1);
}
```

---

### Example 2: Minimal Modern Design

**Widget Configuration**:
```
Container CSS Class: minimal-picker
Label CSS Class: minimal-label
Input CSS Class: minimal-input
Calendar CSS Class: minimal-calendar
Icon Position: Left
Show Icon: Yes
```

**CSS**:
```css
.minimal-picker {
    width: 100%;
}

.minimal-label {
    font-size: 12px;
    color: #9ca3af;
    font-weight: 400;
    margin-bottom: 4px;
    text-transform: lowercase;
}

.minimal-input {
    border: none;
    border-bottom: 1px solid #e5e7eb;
    border-radius: 0;
    padding: 8px 8px 8px 32px;
    font-size: 15px;
    background: transparent;
    transition: border-color 0.2s;
}

.minimal-input:focus {
    border-bottom-color: #3b82f6;
    box-shadow: none;
    outline: none;
}

.minimal-calendar {
    border: none;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    border-radius: 12px;
    overflow: hidden;
}

.minimal-calendar .react-datepicker__header {
    background: white;
    border-bottom: 1px solid #f3f4f6;
    padding-top: 12px;
}

.minimal-calendar .react-datepicker__day {
    border-radius: 6px;
    margin: 2px;
}

.minimal-calendar .react-datepicker__day--selected {
    background: #3b82f6;
    border-radius: 6px;
}
```

---

### Example 3: Material Design

**Widget Configuration**:
```
Container CSS Class: material-picker
Label CSS Class: material-label
Input CSS Class: material-input
Calendar CSS Class: material-calendar
Icon Position: Right
Custom Icon: <span class="material-icons">event</span>
```

**CSS**:
```css
.material-picker {
    font-family: 'Roboto', sans-serif;
}

.material-label {
    color: rgba(0, 0, 0, 0.6);
    font-size: 12px;
    font-weight: 400;
    transform: translateY(-8px);
    transition: all 0.2s;
}

.material-input {
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 0;
    padding: 12px 40px 12px 0;
    font-size: 16px;
    background: transparent;
    transition: border-color 0.2s;
}

.material-input:focus {
    border-bottom: 2px solid #6200ee;
    box-shadow: none;
    outline: none;
}

.material-input:focus + .material-label {
    color: #6200ee;
}

.material-calendar {
    border-radius: 4px;
    box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),
                0 8px 10px 1px rgba(0, 0, 0, 0.14),
                0 3px 14px 2px rgba(0, 0, 0, 0.12);
}

.material-calendar .react-datepicker__header {
    background: #6200ee;
    padding: 16px 0;
}

.material-calendar .react-datepicker__current-month,
.material-calendar .react-datepicker__day-name {
    color: white;
}

.material-calendar .react-datepicker__day--selected {
    background: #6200ee;
    border-radius: 50%;
}

.material-calendar .react-datepicker__day:hover {
    border-radius: 50%;
    background: rgba(98, 0, 238, 0.1);
}
```

---

## Best Practices

### 1. Class Naming Conventions
- Use **BEM** (Block Element Modifier) methodology
- Prefix with component name to avoid conflicts
- Example: `.datepicker-container`, `.datepicker-label`, `.datepicker-input`

### 2. Specificity
- Use specific class selectors, avoid `!important` when possible
- Example: `.custom-calendar .react-datepicker__day--selected` instead of `.react-datepicker__day--selected !important`

### 3. Accessibility
- Maintain color contrast ratios (WCAG AA: 4.5:1 for text)
- Don't rely solely on color for state indication
- Ensure focus states are visible
- Test with screen readers when using custom icons

### 4. Responsive Design
```css
/* Mobile-first approach */
.responsive-picker {
    width: 100%;
}

.responsive-picker .datepicker-input {
    font-size: 16px; /* Prevents zoom on iOS */
}

@media (min-width: 768px) {
    .responsive-picker {
        max-width: 400px;
    }
    
    .responsive-picker .datepicker-input {
        font-size: 14px;
    }
}
```

### 5. Performance
- Avoid overly complex selectors
- Use CSS custom properties for theming
- Minimize shadow DOM piercing

### 6. Icon Accessibility
When using custom icons, include ARIA attributes:

```html
<!-- Good -->
<i class="fas fa-calendar-alt" aria-hidden="true"></i>

<!-- Better with SVG -->
<svg aria-label="Calendar" role="img" width="18" height="18">
  <title>Calendar</title>
  <path d="..."/>
</svg>
```

---

## Troubleshooting

### Icon Not Showing
1. Verify icon font library is loaded (Font Awesome, Material Icons)
2. Check for typos in icon class names
3. Ensure SVG code is valid HTML
4. Test icon markup in isolation

### Calendar Popup Cut Off
1. Use `With Portal: Yes` property
2. Adjust z-index in Calendar CSS Class
3. Check parent container overflow settings

### Styles Not Applying
1. Check class name spelling
2. Verify CSS is loaded in your theme
3. Use browser DevTools to check applied styles
4. Ensure specificity is high enough

### Icon Position Not Working
1. Verify `Icon Position` property is set
2. Check that `Show Icon: Yes` is enabled
3. Clear browser cache
4. Inspect padding values in DevTools

---

## React DatePicker CSS Classes Reference

When styling the calendar, these are the key react-datepicker classes you can target:

| Class | Element |
|-------|---------|
| `.react-datepicker` | Main calendar container |
| `.react-datepicker__header` | Calendar header |
| `.react-datepicker__current-month` | Current month text |
| `.react-datepicker__day-name` | Day of week labels (S M T W T F S) |
| `.react-datepicker__day` | Individual date cells |
| `.react-datepicker__day--selected` | Selected date |
| `.react-datepicker__day--today` | Today's date |
| `.react-datepicker__day--disabled` | Disabled dates |
| `.react-datepicker__day--in-range` | Dates in selected range |
| `.react-datepicker__month` | Month container |
| `.react-datepicker__navigation` | Navigation arrows |
| `.react-datepicker__time-container` | Time picker container |

Use these in combination with your Calendar CSS Class:

```css
.my-calendar .react-datepicker__day--selected {
    background: #ff5733;
}

.my-calendar .react-datepicker__day--today {
    border: 2px solid #ff5733;
}
```

---

## Summary

Delorie-Dates provides **four CSS class properties** for complete styling control:

1. **Container CSS Class** - Outer wrapper styling
2. **Label CSS Class** - Label typography and appearance  
3. **Input CSS Class** - Input field styling
4. **Calendar CSS Class** - Calendar popup theming

Plus **icon customization**:
- **Icon Position** - Left or right placement
- **Custom Icon** - Any SVG, icon font, or HTML

This architecture enables:
- ✅ Complete visual customization without widget modification
- ✅ Brand consistency across applications
- ✅ Support for any design system (Material, Bootstrap, custom)
- ✅ Responsive and accessible implementations
- ✅ Easy theming and white-labeling
