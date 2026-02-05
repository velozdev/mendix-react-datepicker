# Update on Close Feature - Technical Documentation

## Overview

The `updateOnClose` feature is a unique capability of the Delorie-Dates widget that defers attribute updates until the calendar picker closes. This is particularly valuable for range selection and complex validation scenarios.

## Problem Statement

In standard date picker implementations, attribute values are updated immediately when a user selects a date. This creates several issues:

### Range Selection Problems
When selecting a date range:
1. User clicks start date → **Attribute updates immediately**
2. End date is still null/undefined → **Validation may fail**
3. User sees error messages while still selecting
4. Poor user experience

### Other Issues
- Premature microflow triggers during selection
- Unnecessary onChange events
- Validation messages appearing too early
- Database commits before selection is complete

## Solution: updateOnClose

When `updateOnClose` is enabled:
1. User selections are stored in **temporary component state**
2. Visual feedback is immediate (calendar shows selection)
3. **No attribute updates** occur during selection
4. When calendar closes, **all changes commit atomically**
5. onChange action fires once with complete selection

## Implementation Details

### Component State
```typescript
const [tempDate, setTempDate] = useState<Date | [Date | null, Date | null] | null | undefined>(undefined);
const isCalendarOpen = useRef(false);
```

### Selection Flow
```
updateOnClose = true:
User selects date → setTempDate(date) → Display updates → User closes calendar → 
setValue(tempDate) → onChange action → Calendar closes

updateOnClose = false (default):
User selects date → setValue(date) → onChange action → Display updates
```

### Range Selection Flow
```
updateOnClose = true:
User selects start → setTempDate([start, null]) → Display shows start →
User selects end → setTempDate([start, end]) → Display shows range →
User closes → startAttribute.setValue(start) + endAttribute.setValue(end) → 
onChange action → Validation runs on complete range
```

## API

### XML Configuration
```xml
<property key="updateOnClose" type="boolean" defaultValue="false">
    <caption>Update on Close Only</caption>
    <description>Defer attribute updates until calendar closes</description>
</property>
```

### TypeScript Interface
```typescript
interface DeloriesDateContainerProps {
    // ... other props
    updateOnClose: boolean;
}
```

## Usage Examples

### Example 1: Range Selection with Validation
```
Domain Model:
- Booking.StartDate (required)
- Booking.EndDate (required)
- Validation: EndDate must be after StartDate

Configuration:
- Enable Range Selection: true
- Update on Close: true  ← Prevents validation errors during selection
- On Change Action: ValidateBooking microflow
```

Without updateOnClose:
- User selects start date (Feb 15)
- StartDate commits immediately
- EndDate is still null
- Validation fails: "End date is required"
- User sees error while still selecting ❌

With updateOnClose:
- User selects start date (Feb 15)
- Stored in temp state only
- User selects end date (Feb 20)
- Both stored in temp state
- User closes calendar
- Both dates commit together
- Validation runs on complete range
- No errors during selection ✅

### Example 2: Microflow Triggers
```
Scenario: Calculate price based on date range

Configuration:
- Update on Close: true
- On Change Action: CalculatePrice microflow

Benefit:
- CalculatePrice only runs ONCE after complete selection
- Not after each individual date click
- Reduces unnecessary calculations
- Better performance
```

### Example 3: Multi-Selection Changes
```
User behavior:
1. Selects Feb 15-20 (changes mind)
2. Selects Feb 22-28 (final choice)

updateOnClose = false:
- Commits Feb 15-20 to database
- Triggers onChange
- Commits Feb 22-28 to database
- Triggers onChange again
- 2 database operations, 2 microflow calls

updateOnClose = true:
- Only Feb 22-28 commits
- onChange fires once
- 1 database operation, 1 microflow call
```

## Edge Cases Handled

### 1. Closing Without Selection
```typescript
if (tempDate !== undefined) {
    // Only commit if user actually selected something
    commitDate(tempDate);
}
```

### 2. Clear Functionality
```typescript
onChange(null) → setTempDate(null) → onClose() → setValue(undefined)
```

### 3. Disabled/ReadOnly States
```typescript
if (!isEditable) {
    return; // No updates at all
}
```

### 4. Multiple Changes Before Close
```typescript
onChange(date1) → setTempDate(date1)
onChange(date2) → setTempDate(date2)  // Overwrites date1
onClose() → commits only date2
```

## Testing

Comprehensive test suite in `src/__tests__/DelorieDate.spec.tsx`:

### Test Categories
1. **Immediate Updates (updateOnClose = false)**
   - Verifies default behavior unchanged
   - Backward compatibility

2. **Deferred Updates (updateOnClose = true)**
   - setValue not called during selection
   - setValue called on close
   - onChange action deferred

3. **Range Selection**
   - Both dates deferred
   - Partial selection handling
   - Multiple changes

4. **Clear Functionality**
   - Clear deferred until close

5. **Edge Cases**
   - Close without selection
   - Multiple changes
   - Disabled/ReadOnly states

### Sample Test
```typescript
it("updates both range attributes when calendar closes", () => {
    const component = shallow(<DelorieDate {...props} updateOnClose={true} />);
    const datePicker = component.find("DatePicker");
    
    datePicker.prop("onChange")([startDate, endDate]);
    expect(mockStartSetValue).not.toHaveBeenCalled();  // Not yet!
    
    datePicker.prop("onCalendarClose")();
    expect(mockStartSetValue).toHaveBeenCalledWith(startDate);  // Now!
    expect(mockEndSetValue).toHaveBeenCalledWith(endDate);
});
```

## Performance Considerations

### Benefits
- ✅ Reduced database operations
- ✅ Fewer microflow executions  
- ✅ Less validation overhead
- ✅ Better perceived performance

### Tradeoffs
- Component state overhead (minimal)
- Slightly more complex logic
- React re-renders still occur for visual feedback

## Backward Compatibility

- Default value: `false`
- Existing widgets: No behavior change
- Opt-in feature
- No breaking changes

## Browser Support

Works in all modern browsers:
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Mobile browsers

## Future Enhancements

Potential improvements:
1. Add optional "Apply" button for explicit commit
2. Show pending changes indicator
3. Cancel/revert capability
4. Debounce threshold option
5. Custom validation hooks before commit

## Comparison with Marketplace Widgets

| Feature | Delorie-Dates | Standard Pickers |
|---------|---------------|------------------|
| Deferred Updates | ✅ Yes | ❌ No |
| Range Validation Control | ✅ Yes | ❌ No |
| Atomic Commits | ✅ Yes | ❌ No |
| Reduced onChange Calls | ✅ Yes | ❌ No |

## Conclusion

The `updateOnClose` feature provides a unique solution to common date picker UX problems, particularly for range selection scenarios. It gives developers fine-grained control over when attribute updates occur, enabling better validation flows and improved user experience.
