# Delorie-Dates

<!-- CI/CD Badges -->
[![GitLab Pipeline](https://img.shields.io/badge/gitlab-pipeline-orange?logo=gitlab)](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/-/pipelines)
[![GitLab Coverage](https://img.shields.io/badge/coverage-86%25-brightgreen?logo=gitlab)](https://gitlab.com/YOUR-NAMESPACE/delorie-dates)
[![GitHub Tests](https://img.shields.io/badge/github-tests-passing?logo=github)](https://github.com/YOUR-USERNAME/delorie-dates/actions)
[![codecov](https://img.shields.io/badge/codecov-86%25-brightgreen?logo=codecov)](https://codecov.io/gh/YOUR-USERNAME/delorie-dates)

<!-- Project Badges -->
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Mendix](https://img.shields.io/badge/Mendix-10.24.0-blue.svg)](https://www.mendix.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org)

An advanced Mendix date picker widget built on top of `react-datepicker` with extensive customization options.

## 🌟 Key Differentiator

**Update on Close Only** - Unlike other date picker widgets, Delorie-Dates includes a unique `updateOnClose` feature that defers attribute updates until the calendar closes. This is especially valuable for:

- **Range Selection** - Avoid validation errors while users are selecting start and end dates
- **Better UX** - Prevent premature microflow triggers or validation messages
- **Data Integrity** - Ensure complete date selections before committing to the database
- **Form Validation** - Reduce unnecessary validation runs during selection

When enabled, users can freely interact with the calendar without triggering onChange events or validation until they're done selecting their date(s).

## Features

✨ **Comprehensive Date & Time Selection**
- Single date or date range selection
- Time picker with configurable intervals
- Time-only mode
- Min/max date restrictions
- Include/exclude specific dates
- Custom date filtering logic

🎨 **Highly Customizable UI**
- Flexible label positioning (above or left of input)
- Smart width defaults (auto-adjusts for date vs range)
- Configurable min/max widths for responsive layouts
- Granular CSS class control (container, label, input, calendar)
- Calendar icon positioning (left or right)
- Custom icon support (SVG, Font Awesome, Material Icons, etc.)
- Custom date formats
- Multiple locale support (10+ languages)
- Inline or popup display
- Month and year dropdowns
- Scrollable year selection
- Multiple months display
- Custom CSS classes

🌍 **Internationalization**
- Support for English (US/GB), Spanish, French, German, Dutch, Italian, Portuguese, Japanese, and Chinese
- Powered by date-fns localization

📱 **Accessibility & Mobile-Friendly**
- Portal mode for better mobile experience
- Keyboard navigation
- Tab index control
- Auto-focus option
- Week numbers display
- Read-only and disabled states

🔧 **Advanced Features**
- **Update on Close Only** - Defer updates until calendar closes (unique feature!)
- Highlight specific dates
- Custom callbacks (onChange, onOpen, onClose)
- Range interval exclusions
- Today button
- Clearable option
- Previous months display

## Installation

1. Download the `.mpk` file from the releases page
2. Add it to your Mendix project's `widgets` folder
3. Run your project to install dependencies

## Configuration

### Date Binding

Configure which attributes the widget binds to based on your selection mode:

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Date Attribute** | DateTime | For single date | **Single date mode only**: The DateTime attribute to bind to (e.g., `Person.BirthDate`) |
| **Enable Range Selection** | Boolean | Always | Set to `true` for date ranges, `false` for single dates (default: `false`) |
| **Start Date Attribute** | DateTime | For range | **Range mode only**: The DateTime attribute for range start (e.g., `Booking.StartDate`) |
| **End Date Attribute** | DateTime | For range | **Range mode only**: The DateTime attribute for range end (e.g., `Booking.EndDate`) |

> **Important**: 
> - **Single Date Mode** (`Enable Range Selection` = `false`): Use only **Date Attribute**
> - **Range Mode** (`Enable Range Selection` = `true`): Use only **Start Date Attribute** + **End Date Attribute** (Date Attribute is ignored)

### Date & Time Behavior

| Property | Type | Description |
|----------|------|-------------|
| **Minimum Date Type** | Enum | How to set min date: None / From Attribute / From Expression |
| **Minimum Date Attribute** | DateTime | Static minimum date from attribute (when type = Attribute) |
| **Minimum Date Expression** | Expression | Dynamic minimum date from expression (when type = Expression) |
| **Maximum Date Type** | Enum | How to set max date: None / From Attribute / From Expression |
| **Maximum Date Attribute** | DateTime | Static maximum date from attribute (when type = Attribute) |
| **Maximum Date Expression** | Expression | Dynamic maximum date from expression (when type = Expression) |
| **Show Time Select** | Boolean | Enable time selection |
| **Time Only Mode** | Boolean | Show only time picker |
| **Time Intervals** | Integer | Time interval in minutes (default: 30) |
| **Date Format Preset** | Enum | Choose from common date formats (see options below) |
| **Custom Format Override** | String | Optional: Advanced custom format pattern (overrides preset if set) |
| **Show Day of Week** | Enum | Display day before date: None / Abbreviated (Mon) / Full (Monday) |
| **Locale** | Enum | Localization setting |
| **Exclude Dates** | Expression | Expression returning comma-separated ISO dates to exclude |
| **Include Dates** | Expression | Expression returning comma-separated ISO dates to include |

#### Dynamic Min/Max Dates

Set minimum and maximum dates either statically (from an attribute) or dynamically (from an expression):

**Common Use Cases**:

| Scenario | Min Date Type | Min Date Expression Example |
|----------|---------------|----------------------------|
| **No past dates** | Expression | `[%CurrentDateTime%]` |
| **30 days ago minimum** | Expression | `formatDateTime(addDays([%CurrentDateTime%], -30), 'yyyy-MM-ddTHH:mm:ss')` |
| **Start of this year** | Expression | `formatDateTime([%BeginOfCurrentYear%], 'yyyy-MM-ddTHH:mm:ss')` |
| **From context attribute** | Attribute | Select your `MinDate` attribute |

| Scenario | Max Date Type | Max Date Expression Example |
|----------|---------------|----------------------------|
| **No future dates (today max)** | Expression | `[%CurrentDateTime%]` |
| **365 days from now** | Expression | `formatDateTime(addDays([%CurrentDateTime%], 365), 'yyyy-MM-ddTHH:mm:ss')` |
| **End of this year** | Expression | `formatDateTime([%EndOfCurrentYear%], 'yyyy-MM-ddTHH:mm:ss')` |
| **From context attribute** | Attribute | Select your `MaxDate` attribute |

**Expression Tips**:
- Return ISO format string: `'yyyy-MM-ddTHH:mm:ss'` or `'yyyy-MM-dd'`
- Use Mendix date functions: `addDays()`, `addMonths()`, `addYears()`
- Use system variables: `[%CurrentDateTime%]`, `[%BeginOfCurrentDay%]`, etc.
- Example: `formatDateTime(addDays([%CurrentDateTime%], 7), 'yyyy-MM-dd')` = 7 days from now

#### Date Format Presets

Choose from common formats without needing to know format patterns:

| Preset | Example Output | When to Use |
|--------|----------------|-------------|
| **US Standard** | 02/05/2024 | Standard US date format |
| **US with Time** | 02/05/2024 3:30 PM | US format with 12-hour time |
| **US with 24h Time** | 02/05/2024 15:30 | US format with 24-hour time |
| **European** | 05/02/2024 | European date format (day first) |
| **European with Time** | 05/02/2024 15:30 | European format with time |
| **ISO Standard** | 2024-02-05 | International ISO format |
| **ISO with Time** | 2024-02-05 15:30 | ISO format with time |
| **Written Short** | Feb 05, 2024 | Abbreviated month name |
| **Written Full** | February 5th, 2024 | Full month with ordinal day |
| **With Day** | Mon, Feb 05, 2024 | Abbreviated weekday included |
| **Full Day** | Monday, February 5, 2024 | Full weekday and month |
| **Time Only 12h** | 3:30 PM | Time picker (12-hour format) |
| **Time Only 24h** | 15:30 | Time picker (24-hour format) |

> **Tip**: Start with a preset for ease of use. Only use **Custom Format Override** if you need a very specific format not listed above.

#### Custom Format Patterns (Advanced)

If you need a custom format, use these patterns in **Custom Format Override**:

| Pattern | Output | Description |
|---------|--------|-------------|
| `MM` | 02 | Month (2 digits) |
| `M` | 2 | Month (1-2 digits) |
| `MMM` | Feb | Month (short name) |
| `MMMM` | February | Month (full name) |
| `dd` | 05 | Day (2 digits) |
| `d` | 5 | Day (1-2 digits) |
| `do` | 5th | Day with ordinal |
| `yyyy` | 2024 | Year (4 digits) |
| `yy` | 24 | Year (2 digits) |
| `EEE` | Mon | Weekday (abbreviated) |
| `EEEE` | Monday | Weekday (full) |
| `HH` | 15 | Hour (24h, 2 digits) |
| `H` | 15 | Hour (24h, 1-2 digits) |
| `h` | 3 | Hour (12h, 1-2 digits) |
| `hh` | 03 | Hour (12h, 2 digits) |
| `mm` | 30 | Minutes (2 digits) |
| `aa` | PM | AM/PM |

**Example Custom Formats**:
- `EEEE, MMMM do, yyyy` → "Monday, February 5th, 2024"
- `dd.MM.yyyy` → "05.02.2024"
- `yyyy/MM/dd HH:mm:ss` → "2024/02/05 15:30:00"

### UI & Display

| Property | Type | Description |
|----------|------|-------------|
| **Label** | String | **Required** - Accessible label for the date picker |
| **Label Position** | Enum | Position of label: `Above` (default) or `Left` |
| **Minimum Width** | Integer | Minimum width in pixels (default: 200 for date, 300 for range) |
| **Maximum Width** | Integer | Maximum width in pixels (default: 400 for date, 500 for range) |
| **Placeholder Text** | String | Placeholder text for the input |
| **Container CSS Class** | String | Custom CSS class for the container element |
| **Label CSS Class** | String | Custom CSS class for the label element |
| **Input CSS Class** | String | Custom CSS class for the input element |
| **Calendar CSS Class** | String | Custom CSS class for the calendar popup |
| **Inline Display** | Boolean | Display calendar inline instead of popup |
| **Show Icon** | Boolean | Display calendar icon |
| **Icon Position** | Enum | Position of icon: `Left` or `Right` (default) |
| **Custom Icon** | String | Custom SVG/HTML markup for calendar icon |
| **Use Portal** | Boolean | Render in portal (better for mobile) |
| **Show Month Dropdown** | Boolean | Show month selection dropdown |
| **Show Year Dropdown** | Boolean | Show year selection dropdown |
| **Scrollable Year Dropdown** | Boolean | Make year dropdown scrollable |
| **Year Dropdown Range** | Integer | Number of years in dropdown |

### Accessibility & Interaction

| Property | Type | Description |
|----------|------|-------------|
| **Editable** | Enum | Control editability (Default/Never) |
| **Read Only** | Boolean | Make input read-only |
| **Close on Select** | Boolean | Close calendar when date is selected |
| **Show Week Numbers** | Boolean | Display week numbers |
| **Clearable** | Boolean | Show clear button |
| **Auto Focus** | Boolean | Auto-focus input on load |

**Note:** Tab index is available as a standard system property in the Common tab.

### Advanced

| Property | Type | Description |
|----------|------|-------------|
| **Highlight Dates** | Expression | Expression returning dates to highlight |
| **On Change Action** | Action | Action triggered on date change |
| **On Calendar Open** | Action | Action triggered on calendar open |
| **On Calendar Close** | Action | Action triggered on calendar close |
| **Update on Close Only** | Boolean | **⭐ Unique Feature!** Defer attribute updates until calendar closes (prevents validation errors during range selection) |
| **Fixed Height Calendar** | Boolean | Use fixed height for calendar |
| **Show Popper Arrow** | Boolean | Show arrow on popup |
| **Today Button** | String | Text for today button (empty to hide) |
| **Weekday Format** | Enum | Format for weekday headers (Narrow/Short/Long) |
| **Months Shown** | Integer | Number of months to display |
| **Show Previous Months** | Boolean | Show days from previous month |

## Usage Examples

### Basic Date Picker (Single Date)

For selecting a single date:

**Required Configuration**:
- **Date Attribute**: `Person.BirthDate` (your DateTime attribute)
- **Label**: "Date of Birth"
- **Enable Range Selection**: `false` (default)

**Optional**:
- **Placeholder Text**: "Select a date..."
- **Date Format**: "MM/dd/yyyy"
- **Min Date**: Set to prevent past dates if needed

### Date Range Picker with Update on Close

For selecting start and end dates (e.g., vacation booking, report filters):

**⭐ Recommended Configuration** - Avoid validation errors during range selection:

**Required Configuration**:
1. **Enable Range Selection**: `true`
2. **Start Date Attribute**: `Booking.StartDate`
3. **End Date Attribute**: `Booking.EndDate`
4. **Label**: "Booking Period"

**Important**: Do NOT set "Date Attribute" - it's ignored when range mode is enabled!

**Recommended Settings**:
- **Enable "Update on Close Only"**: `true` - Prevents validation errors while selecting dates
- **Months Shown**: `2` - Shows two months side-by-side for better UX
- **Placeholder Text**: "Select date range..."

**Why this matters:** When selecting a date range, users typically select the start date first, then the end date. Without "Update on Close", the start date gets committed immediately, which may trigger validation errors if your domain model requires both dates or if the start date alone creates an invalid state. With this feature enabled, both dates are committed only when the user closes the calendar, ensuring a complete and valid selection.

### Quick Reference: Single Date vs Range

| Mode | Date Attribute | Start Date Attribute | End Date Attribute | Enable Range Selection |
|------|----------------|----------------------|--------------------|------------------------|
| **Single Date** | ✅ Required (`Person.BirthDate`) | ❌ Leave empty | ❌ Leave empty | `false` |
| **Date Range** | ❌ Ignored | ✅ Required (`Booking.StartDate`) | ✅ Required (`Booking.EndDate`) | `true` |

### Date Range Picker (Without Update on Close)

1. Enable **Range Selection**
2. Set **Start Date Attribute** and **End Date Attribute**
3. Optionally increase **Months Shown** to 2 for better UX

### Time Picker

1. Enable **Show Time Select**
2. Set **Time Intervals** (e.g., 15 for 15-minute intervals)
3. Update **Date Format** to include time (e.g., "MM/dd/yyyy HH:mm")

### Exclude Weekends

Use the **Exclude Dates Expression** to return dates:
```
// In a microflow, generate comma-separated ISO dates
"2024-01-06,2024-01-07,2024-01-13,2024-01-14,..."
```

### Highlight Special Dates

Use **Highlight Dates Expression** to mark important dates in yellow.

### Label Layout Options

The widget supports two label positions for flexible form layouts:

**Above (Default)** - Vertical layout with label above the input:
```
Label
[Date Input Field]
```

**Left** - Horizontal layout with label to the left of input:
```
Label: [Date Input Field]
```

This is useful for compact forms or when aligning with other horizontally-laid-out inputs.

### Width Control with Smart Defaults

The widget automatically adjusts its default width based on whether you're selecting a single date or a date range:

- **Single Date**: Default min-width 200px, max-width 400px
- **Date Range**: Default min-width 300px, max-width 500px

You can override these defaults:
- **Minimum Width**: Prevents the input from becoming too narrow
- **Maximum Width**: Constrains the input on wide screens

**Example Use Cases:**
- Date Range in narrow sidebar: Set min-width to 250px, max-width to 350px
- Single date in wide form: Set min-width to 300px for consistency with other inputs
- Responsive forms: Leave defaults for automatic sizing

### Granular CSS Class Control

Apply custom CSS classes to specific elements for precise styling:

**Container CSS Class**
- Applied to the outermost wrapper element
- Use for: Overall positioning, margins, custom layout adjustments
- Example: `"my-datepicker-wrapper"` for custom spacing

**Label CSS Class**
- Applied to the label element
- Use for: Custom label styling, branding, typography
- Example: `"form-label-bold"` for bolder labels

**Input CSS Class**
- Applied to the date input field
- Use for: Input-specific styling, borders, backgrounds
- Example: `"custom-input-field"` for themed inputs

**Calendar CSS Class**
- Applied to the calendar popup
- Use for: Calendar-specific theming, z-index adjustments
- Example: `"dark-theme-calendar"` for dark mode calendars

**Example Configuration:**
```
Container CSS Class: "appointment-picker-container"
Label CSS Class: "required-field-label"
Input CSS Class: "form-control-lg"
Calendar CSS Class: "custom-calendar-theme"
```

### Calendar Icon Customization

**Icon Position**
- **Right (Default)**: Icon appears on the right side of the input
- **Left**: Icon appears on the left side of the input

Icon positioning automatically adjusts input padding to prevent text overlap.

**Custom Icon**
You can replace the default calendar icon with your own SVG or HTML markup:

```html
<!-- Font Awesome Icon -->
<i class="fas fa-calendar-alt"></i>

<!-- Custom SVG -->
<svg width="16" height="16" viewBox="0 0 16 16">
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5z"/>
</svg>

<!-- Material Icons -->
<span class="material-icons">event</span>
```

**Use Cases:**
- Brand consistency: Use your company's icon set
- Icon libraries: Font Awesome, Material Icons, custom SVG
- Accessibility: Add ARIA labels to custom icons
- Theming: Different icons for different themes

## Development

### Build Commands

```bash
# Install dependencies
npm install

# Start development mode
npm run dev

# Build widget
npm run build

# Run tests
npm run test

# Format code
npm run format

# Lint code
npm run lint

# Create release package
npm run release
```

### Project Structure

```
delorie-dates/
├── src/
│   ├── __tests__/
│   │   └── DelorieDate.spec.tsx  # Unit tests for updateOnClose feature
│   ├── DelorieDate.tsx          # Main widget component
│   ├── DelorieDate.xml          # Widget configuration
│   ├── DelorieDate.editorConfig.ts
│   ├── DelorieDate.editorPreview.tsx
│   └── ui/
│       └── DelorieDate.css      # Custom styles
├── typings/
│   └── DelorieDate.d.ts         # TypeScript definitions
├── package.json
├── tsconfig.json
└── README.md
```

## Testing

The widget includes comprehensive unit tests for the unique `updateOnClose` feature located in `src/__tests__/DelorieDate.spec.tsx`. These tests verify:

- ✅ Immediate updates when `updateOnClose` is false (default behavior)
- ✅ Deferred updates when `updateOnClose` is true
- ✅ Proper handling of range selection with deferred updates
- ✅ Correct callback action execution order
- ✅ Edge cases (closing without selection, multiple changes, clear functionality)

**Test Coverage:**
- Single date selection (immediate vs deferred)
- Range selection (preventing validation errors)
- Clear functionality
- onChange action triggering
- Calendar open/close callbacks
- Disabled and read-only states

Run tests with:
```bash
npm test
```

## Dependencies

- `react-datepicker`: ^4.21.0
- `date-fns`: ^2.30.0
- `classnames`: ^2.3.2

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Apache-2.0

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues, questions, or feature requests, please open an issue on the GitHub repository.

## Changelog

### Version 1.0.0
- Initial release
- Full react-datepicker integration
- 50+ configurable options
- 10+ locale support
- Range selection
- Time picker
- Advanced customization options
