# Design Specification

Visual and interaction design reference for the Adaptive Card Builder.

## 🎨 Design System: Magnetic

### Color Palette

#### Primary Colors (Actions & Emphasis)
```css
primary-50:  #f0f4ff  /* Lightest - backgrounds */
primary-100: #e0e9ff  /* Light - accents */
primary-500: #6366f1  /* Base - links, focus */
primary-600: #4f46e5  /* Medium - primary buttons */
primary-700: #4338ca  /* Dark - hover states */
primary-800: #3730a3  /* Darker - active states */
```

#### Surface Colors (UI Elements)
```css
surface-50:  #fafafa  /* Page background */
surface-100: #f5f5f5  /* Card backgrounds */
surface-200: #e5e5e5  /* Borders, dividers */
surface-400: #a3a3a3  /* Placeholder text */
surface-600: #525252  /* Secondary text */
surface-900: #171717  /* Primary text */
```

#### Semantic Colors
```css
green-50:  #f0fdf4  /* Success background */
green-600: #16a34a  /* Success text */
red-50:    #fef2f2  /* Error background */
red-600:   #dc2626  /* Error text */
```

### Typography

#### Font Family
```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

#### Scale
- **Page Titles**: 3xl (30px), semibold, surface-900
- **Section Titles**: lg (18px), semibold, surface-900
- **Subsection**: base (16px), semibold, surface-900
- **Body Text**: base (16px), regular, surface-600
- **Labels**: sm (14px), medium, surface-700
- **Helper Text**: sm (14px), regular, surface-500
- **Small Text**: xs (12px), regular, surface-600

### Spacing Scale

Based on 4px base unit:
```
1  = 4px    (0.25rem)
2  = 8px    (0.5rem)
3  = 12px   (0.75rem)
4  = 16px   (1rem)
5  = 20px   (1.25rem)
6  = 24px   (1.5rem)
8  = 32px   (2rem)
12 = 48px   (3rem)
```

**Generous spacing principle**: Prefer larger gaps (6-8) between sections.

### Shadows

```css
/* Soft - Default cards */
shadow-soft: 0 2px 8px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06);

/* Soft-lg - Hover states, modals */
shadow-soft-lg: 0 8px 24px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.04);

/* Soft-xl - Dialogs, popovers */
shadow-soft-xl: 0 20px 40px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04);
```

### Border Radius

```css
rounded-lg:  8px   /* Buttons, inputs, small cards */
rounded-xl:  12px  /* Large cards, containers */
rounded-full: 9999px /* Pills, avatars */
```

---

## 🧩 Component Specifications

### Buttons

#### Primary Button
```css
Background: primary-600
Text: white
Padding: 10px 16px (py-2.5 px-4)
Border-radius: 8px
Font: medium (500)
Shadow: sm
Hover: primary-700, shadow-md
Active: primary-800
Focus: 2px ring primary-500, 2px offset
```

**Usage**: Main actions (Post Card, Continue, Test Connection)

#### Secondary Button
```css
Background: white
Text: surface-700
Border: 1px surface-200
Padding: 10px 16px
Border-radius: 8px
Font: medium
Hover: bg-surface-50, border-surface-300
Focus: 2px ring primary-500, 2px offset
```

**Usage**: Secondary actions (Back, Cancel)

#### Ghost Button
```css
Background: transparent
Text: surface-600
Padding: 10px 16px
Border-radius: 8px
Hover: bg-surface-100, text-surface-900
Focus: 2px ring primary-500, 2px offset
```

**Usage**: Tertiary actions (Add Demo, Format)

### Form Elements

#### Text Input
```css
Width: 100%
Padding: 12px 16px (py-3 px-4)
Background: white
Border: 1px surface-200
Border-radius: 8px
Font: base, regular
Placeholder: surface-400
Focus: 2px ring primary-500, 2px offset
Error: border-red-300, focus-ring-red-500
```

#### Text Area
Same as text input, plus:
```css
Resize: none (disabled)
Min-height: 96px (rows={4})
```

#### Label
```css
Display: block
Font: sm, medium (500)
Color: surface-700
Margin-bottom: 8px (mb-2)
```

#### Helper Text
```css
Font: sm, regular
Color: surface-500
Margin-top: 6px (mt-1.5)
```

#### Error Text
```css
Font: sm, regular
Color: red-600
Margin-top: 6px
Icon: AlertCircle (16px)
```

### Cards

#### Base Card
```css
Background: white
Border: 1px surface-100
Border-radius: 12px
Shadow: soft
Padding: 24px (p-6)
```

#### Hover Card
Adds to base:
```css
Transition: all 200ms
Hover: shadow-soft-lg, border-surface-200
```

#### Selected Card
```css
Border: 2px primary-500
Background: primary-50
Shadow: soft
```

### Status Indicators

#### Success Message
```css
Background: green-50
Border: 1px green-200
Border-radius: 12px
Padding: 24px
Icon: CheckCircle (green-600, 24px)
Title: green-900, semibold
Text: green-700
```

#### Error Message
```css
Background: red-50
Border: 1px red-200
Border-radius: 12px
Padding: 24px
Icon: AlertCircle (red-600, 24px)
Title: red-900, semibold
Text: red-700
```

#### Info Message
```css
Background: primary-50
Border: 1px primary-100
Border-radius: 12px
Padding: 20px
Icon: Shield (primary-600, 20px)
Title: primary-900, medium
Text: primary-700
```

---

## 📱 Screen Layouts

### 1. Bot Setup Screen

**Layout**: Centered single column, max-width 672px (max-w-2xl)

**Structure**:
```
┌─────────────────────────────────┐
│       Connect Your Bot          │ ← Title (3xl)
│  Enter your Webex bot token     │ ← Subtitle (lg)
│                                 │
│  ┌──────────────────────────┐  │
│  │  Bot Access Token        │  │ ← Label
│  │  [●●●●●●●●●●●●●●●] [👁] │  │ ← Masked input
│  │  Token stored in memory   │  │ ← Helper text
│  │                           │  │
│  │  [Test Connection]        │  │ ← Primary button
│  └──────────────────────────┘  │
│                                 │
│  ┌──────────────────────────┐  │
│  │ 🛡 Your data is secure    │  │ ← Security notice
│  │ All credentials exist...   │  │
│  └──────────────────────────┘  │
└─────────────────────────────────┘
```

**Spacing**:
- Title to subtitle: 12px
- Subtitle to card: 32px
- Card padding: 32px
- Card to security notice: 24px

### 2. Space Selector

**Layout**: Centered, max-width 896px (max-w-4xl)

**Structure**:
```
┌──────────────────────────────────┐
│     Select a Webex Space         │
│  Choose where to post your card  │
│                                  │
│  ┌────────────────────────────┐ │
│  │ 🔍 Search spaces...        │ │ ← Search input
│  │ Showing 5 of 12 spaces     │ │ ← Result count
│  └────────────────────────────┘ │
│                                  │
│  ┌────────────────────────────┐ │
│  │ [👥] Team Space 1      [✓] │ │ ← Space card (selected)
│  ├────────────────────────────┤ │
│  │ [👥] Project Alpha         │ │ ← Space card
│  ├────────────────────────────┤ │
│  │ [🔒] Direct with John      │ │ ← Space card
│  └────────────────────────────┘ │
│                                  │
│  [← Back]      [Continue →]     │
└──────────────────────────────────┘
```

**Space Card**:
```css
Padding: 16px
Border: 2px solid (surface-200 or primary-500)
Border-radius: 8px
Hover: border-surface-300, bg-surface-50
Selected: border-primary-500, bg-primary-50
```

### 3. Card Builder

**Layout**: Two-column grid, max-width 1280px (max-w-7xl)

**Structure**:
```
┌──────────────────────────────────────────────┐
│         Build Your Adaptive Card             │
│   Use the guided form or edit JSON directly  │
│                                              │
│  [📝 Guided Form] [{ } JSON Editor]  ← Tabs │
│                                              │
│  ┌──────────────┐  ┌─────────────────────┐ │
│  │              │  │                     │ │
│  │   Form or    │  │    Live Preview     │ │
│  │   JSON       │  │                     │ │
│  │   Editor     │  │    [Card Preview]   │ │
│  │              │  │                     │ │
│  │              │  │                     │ │
│  └──────────────┘  └─────────────────────┘ │
│                                              │
│  [← Back]               [Preview & Post →]  │
└──────────────────────────────────────────────┘
```

**Grid**:
```css
grid-cols-1 lg:grid-cols-2
gap: 24px
```

**Preview Panel**:
```css
position: sticky
top: 96px (6rem)
```

### 4. Preview & Post

**Layout**: Centered, max-width 896px (max-w-4xl)

**Structure**:
```
┌──────────────────────────────────┐
│       Preview & Post             │
│  Review your card and post it    │
│                                  │
│  ┌────────────────────────────┐ │
│  │  Posting to                │ │
│  │  [👥] Team Space 1         │ │ ← Selected space
│  └────────────────────────────┘ │
│                                  │
│  ┌────────────────────────────┐ │
│  │     Card Preview           │ │
│  │                            │ │
│  │  [Rendered Adaptive Card]  │ │
│  │                            │ │
│  └────────────────────────────┘ │
│                                  │
│  [← Back to Editor] [📤 Post]   │
└──────────────────────────────────┘
```

---

## 🎭 Interaction States

### Button States

| State | Visual Change | Duration |
|-------|--------------|----------|
| Default | Base colors | - |
| Hover | Darker bg, larger shadow | 200ms |
| Active | Darkest bg | - |
| Focus | 2px ring | - |
| Loading | Spinner, disabled | - |
| Disabled | 50% opacity, no pointer | - |

### Input States

| State | Visual Change |
|-------|--------------|
| Default | Base colors |
| Focus | 2px primary ring |
| Error | Red border, red ring on focus |
| Disabled | Gray bg, gray text |

### Card States

| State | Visual Change | Duration |
|-------|--------------|----------|
| Default | Base shadow | - |
| Hover | Larger shadow, border change | 200ms |
| Selected | Primary border, primary bg | 200ms |
| Active | Scale down 0.98 | 100ms |

---

## ✨ Animations

### Transitions

```css
/* All interactive elements */
transition: all 200ms ease-in-out

/* Shadows only */
transition: box-shadow 200ms ease

/* Colors only */
transition: background-color 200ms ease, color 200ms ease
```

### Entrance Animations

**Fade In** (new screens):
```css
@keyframes fadeIn {
  0%   { opacity: 0; }
  100% { opacity: 1; }
}
animation: fadeIn 300ms ease-in-out
```

**Slide Up** (success messages):
```css
@keyframes slideUp {
  0%   { transform: translateY(10px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
animation: slideUp 300ms ease-out
```

### Loading States

**Spinner** (buttons):
```css
@keyframes spin {
  to { transform: rotate(360deg); }
}
```

**Shimmer** (skeleton loaders):
```css
@keyframes shimmer {
  0%   { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

---

## ♿ Accessibility

### Focus Indicators

**Visible Focus Ring**:
```css
outline: none;
ring: 2px solid primary-500;
ring-offset: 2px;
```

Applied to:
- All buttons
- All inputs
- All interactive cards
- Navigation items

### Keyboard Navigation

| Key | Action |
|-----|--------|
| Tab | Next focusable element |
| Shift+Tab | Previous focusable element |
| Enter | Activate button/link |
| Space | Activate button |
| Escape | Clear/cancel |
| Arrow keys | Navigate lists |

### Screen Reader

**ARIA Labels**:
- All icon-only buttons
- Search inputs
- Toggle buttons
- Status messages

**ARIA States**:
- `aria-invalid` on error inputs
- `aria-selected` on selected items
- `aria-current` on active step
- `aria-describedby` for helpers/errors

**Semantic HTML**:
- `<nav>` for navigation
- `<main>` for content
- `<section>` for sections
- `<button>` for actions
- `<label>` for inputs

---

## 📐 Responsive Design

### Breakpoints

```css
sm:  640px  /* Small tablets */
md:  768px  /* Tablets */
lg:  1024px /* Laptops */
xl:  1280px /* Desktops */
2xl: 1536px /* Large screens */
```

### Layout Adaptations

**Mobile (< 1024px)**:
- Single column layout
- Stack editor and preview
- Full-width buttons
- Reduced padding

**Desktop (≥ 1024px)**:
- Two-column layout
- Side-by-side editor/preview
- Sticky preview panel
- Generous spacing

### Touch Targets

**Minimum size**: 44x44px (WCAG AAA)

Applied to:
- All buttons
- Input fields (height)
- Clickable cards
- Navigation items

---

## 🎯 Design Principles Summary

1. **Soft over Sharp**: Rounded corners, subtle shadows
2. **Calm over Loud**: Muted colors, accent only for actions
3. **Clear over Clever**: Direct communication, no jargon
4. **Space over Density**: Generous padding and margins
5. **Fast over Fancy**: Subtle animations, prioritize performance
6. **Safe over Surprising**: Predictable interactions, clear states

---

**Design System Version**: 1.0  
**Last Updated**: December 2025  
**Maintained By**: Product Team

