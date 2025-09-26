# Design Guidelines: Driver Finance App

## Design Approach
**Utility-Focused Design System Approach** - Following Material Design principles for this data-heavy financial application that prioritizes functionality and clear information hierarchy.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Primary: 220 91% 55% (modern blue for trust and reliability)
- Primary Dark: 220 91% 45% (darker blue for dark mode)

**Supporting Colors:**
- Success: 142 71% 45% (green for positive values/completed goals)
- Warning: 38 92% 50% (orange for approaching deadlines)
- Error: 0 84% 60% (red for overdue debts)
- Surface: 220 14% 96% (light mode backgrounds)
- Surface Dark: 220 13% 9% (dark mode backgrounds)

### B. Typography
**Font Stack:** Inter from Google Fonts
- Headers: 600 weight, sizes 24px-32px
- Body: 400 weight, 16px base
- Data/Numbers: 500 weight for emphasis
- Small text: 14px for secondary information

### C. Layout System
**Tailwind Spacing:** Consistent use of 2, 4, 6, 8, 12, 16 units
- Cards: p-6, gap-4 between elements
- Sections: p-4, m-6 for spacing
- Components: h-12 for buttons, h-8 for inputs

### D. Component Library

**Navigation:**
- Bottom tab bar for mobile (Dashboard, Debts, Goals, Settings)
- Clean sidebar for desktop with icon + label format

**Cards & Containers:**
- Rounded cards (rounded-lg) with subtle shadows
- Progress bars with rounded corners showing percentage and amounts
- Debt cards with priority indicators (colored left border)

**Progress Visualization:**
- Horizontal progress bars with dual labels (current/target amounts)
- Color-coded by category: blue (fixed debts), orange (Serasa), green (goals)
- Visual indicators for completion status

**Forms & Inputs:**
- Clean input fields with floating labels
- Currency inputs with proper formatting
- Toggle switches for "paid" status on debts
- Date pickers for due dates

**Data Display:**
- Summary cards showing daily targets, earnings, and remaining amounts
- Tables for transaction history with alternating row colors
- Alert badges for overdue items

**Action Elements:**
- Primary buttons for main actions (Add Debt, Register Earnings)
- Icon buttons for quick actions (edit, delete, mark paid)
- Floating action button for quick daily entry

### E. Key Design Principles

**Information Hierarchy:**
1. Daily targets and current status (prominently displayed)
2. Progress towards goals (visual progress bars)
3. Upcoming deadlines and priorities
4. Historical data and settings

**Mobile-First Responsive:**
- Touch-friendly button sizes (minimum 44px)
- Swipe gestures for marking items complete
- Optimized input methods for financial data entry

**Visual Feedback:**
- Immediate updates when values change
- Success states when goals are met
- Warning states for missed targets
- Loading states during calculations

**Accessibility:**
- High contrast ratios for all text
- Screen reader friendly labels
- Keyboard navigation support
- Consistent dark mode implementation

This design emphasizes clarity and efficiency for daily financial tracking while maintaining visual appeal through thoughtful use of color and spacing.