# Component Reference Card

Quick reference for all components in the Adaptive Card Builder.

---

## 🖥️ Screen Components

### BotSetup
**Path**: `src/components/screens/BotSetup.jsx`

**Purpose**: Bot token input and connection validation

**Props**: None (uses context)

**State**:
- `tokenInput` - Local token state
- `showToken` - Toggle visibility

**Key Features**:
- Masked input with show/hide
- Real-time validation
- Auto-advance on success
- Security reassurance message

**Hooks Used**:
- `useApp()` - Global state

---

### SpaceSelector
**Path**: `src/components/screens/SpaceSelector.jsx`

**Purpose**: Display and select Webex spaces

**Props**: None (uses context)

**State**:
- `searchQuery` - Filter text

**Key Features**:
- Real-time search
- Keyboard navigation
- Selected state visualization
- Space type indicators

**Hooks Used**:
- `useApp()` - Global state
- `useMemo()` - Filtered list

---

### CardBuilder
**Path**: `src/components/screens/CardBuilder.jsx`

**Purpose**: Container for card editing modes

**Props**: None (uses context)

**State**:
- `activeTab` - Current mode ('form' | 'json')

**Key Features**:
- Tab switching
- Split view layout
- State preservation

**Children**:
- `FormMode` or `JsonMode`
- `LivePreview`

**Hooks Used**:
- `useApp()` - Global state
- `useEffect()` - Sync mode

---

### PreviewPost
**Path**: `src/components/screens/PreviewPost.jsx`

**Purpose**: Final review and posting

**Props**: None (uses context)

**State**:
- `postStatus` - null | 'success' | 'error'
- `postError` - Error message

**Key Features**:
- Space summary
- Final preview
- Post action
- Success/error handling
- Create another option

**Hooks Used**:
- `useApp()` - Global state

---

## 🛠️ Builder Components

### FormMode
**Path**: `src/components/builder/FormMode.jsx`

**Purpose**: Guided form for card creation

**Props**: None (uses context)

**Form Fields**:
- Headline (text input)
- Introduction (textarea)
- Solution Demos (repeatable)
- Essential Demos (repeatable)

**Key Features**:
- Add/remove demo items
- Inline validation
- Real-time updates
- Minimum one item enforced

**Hooks Used**:
- `useApp()` - Global state

**Helper Functions**:
- `handleFieldChange(field, value)`
- `handleDemoChange(section, index, field, value)`
- `addDemo(section)`
- `removeDemo(section, index)`

---

### JsonMode
**Path**: `src/components/builder/JsonMode.jsx`

**Purpose**: Raw JSON editor with validation

**Props**: None (uses context)

**State**:
- `jsonError` - Validation error
- `showSuccess` - Success indicator

**Key Features**:
- Syntax validation
- File import
- Format button
- Real-time validation
- Line numbers (visual)

**Hooks Used**:
- `useApp()` - Global state
- `useEffect()` - Initialize JSON

**Validation Checks**:
- Valid JSON syntax
- `type === 'AdaptiveCard'`
- `version` field exists
- `body` is array

**Helper Functions**:
- `handleJsonChange(value)`
- `handleFileUpload(event)`
- `formatJson()`
- `generateAdaptiveCardFromData(cardData)`
- `updateCardDataFromJson(json, setCardData)`

---

### LivePreview
**Path**: `src/components/builder/LivePreview.jsx`

**Purpose**: Real-time Adaptive Card preview

**Props**: None (uses context)

**State**:
- `previewError` - Render error

**Key Features**:
- Real-time updates
- Adaptive Cards SDK integration
- Error handling
- Mode-aware rendering

**Hooks Used**:
- `useApp()` - Global state
- `useEffect()` - Render card
- `useRef()` - Container ref

**Dependencies**:
- `adaptivecards` package

**Helper Functions**:
- `generateAdaptiveCardFromData(cardData)`

---

## 🧭 Layout Components

### Layout
**Path**: `src/components/Layout.jsx`

**Purpose**: Main application wrapper

**Props**: None (uses context)

**Structure**:
```jsx
<Layout>
  <Header />
  <StepNavigation />
  <CurrentScreen />
</Layout>
```

**Constants**:
- `steps` - Array of step definitions

**Hooks Used**:
- `useApp()` - Global state

---

### Header
**Path**: `src/components/Header.jsx`

**Purpose**: Application header with branding and controls

**Props**: None (uses context)

**Key Features**:
- App branding
- Session-only indicator
- Clear session button
- Sticky positioning

**Hooks Used**:
- `useApp()` - Global state

---

### StepNavigation
**Path**: `src/components/StepNavigation.jsx`

**Purpose**: Stepper navigation component

**Props**:
- `steps` - Array of step objects
- `currentStep` - Active step index

**Key Features**:
- Visual progress indicator
- Click to navigate
- Completed state
- Locked/unlocked logic

**Hooks Used**:
- `useApp()` - Global state

**Helper Functions**:
- `canNavigateToStep(stepId)` - Check if step is accessible
- `isStepCompleted(stepId)` - Check if step is done

---

## 🎣 Custom Hooks

### useKeyboardShortcuts
**Path**: `src/hooks/useKeyboardShortcuts.js`

**Purpose**: Register keyboard shortcuts

**Usage**:
```jsx
useKeyboardShortcuts([
  {
    key: 's',
    ctrl: true,
    action: () => save()
  }
]);
```

**Parameters**:
- `shortcuts` - Array of shortcut objects
  - `key` - Key to listen for
  - `ctrl` - Ctrl/Cmd modifier (optional)
  - `shift` - Shift modifier (optional)
  - `alt` - Alt modifier (optional)
  - `action` - Function to call

**Implementation**:
- Event listener on window
- Cleanup on unmount
- Modifier key matching

---

## 🌐 Context

### AppContext
**Path**: `src/context/AppContext.jsx`

**Purpose**: Global state management

**Provides**:

**State**:
```javascript
{
  // Navigation
  currentStep: number,
  
  // Bot
  botToken: string,
  botConnected: boolean,
  botInfo: object | null,
  
  // Spaces
  spaces: array,
  selectedSpace: object | null,
  
  // Card
  cardData: {
    headline: string,
    introduction: string,
    solutionDemos: array,
    essentialDemos: array
  },
  editorMode: 'form' | 'json',
  jsonContent: string,
  
  // UI
  loading: boolean,
  error: string | null
}
```

**Actions**:
```javascript
{
  // Setters
  setCurrentStep: function,
  setBotToken: function,
  setSelectedSpace: function,
  setCardData: function,
  setEditorMode: function,
  setJsonContent: function,
  setError: function,
  
  // Methods
  testBotConnection: async function,
  postCard: async function,
  clearSession: function
}
```

**Hook**:
```jsx
import { useApp } from '../context/AppContext';

const { botConnected, setCurrentStep } = useApp();
```

---

## 🔧 Utilities

### validators.js
**Path**: `src/utils/validators.js`

**Exports**:

**`validateUrl(url)`**
- Returns: `{ valid: boolean, error?: string }`
- Purpose: Validate URL format

**`validateRequired(value, fieldName)`**
- Returns: `{ valid: boolean, error?: string }`
- Purpose: Check required fields

**`validateBotToken(token)`**
- Returns: `{ valid: boolean, error?: string }`
- Purpose: Validate bot token format

**`sanitizeInput(input)`**
- Returns: `string`
- Purpose: Strip HTML tags (XSS prevention)

**Usage**:
```jsx
import { validateUrl } from '../utils/validators';

const result = validateUrl(linkInput);
if (!result.valid) {
  setError(result.error);
}
```

---

### cardTemplates.js
**Path**: `src/utils/cardTemplates.js`

**Exports**:

**Templates**:
- `defaultCardTemplate` - Sample card
- `blankTemplate` - Empty card
- `announcementTemplate` - Announcement card

**Functions**:
- `getTemplate(name)` - Get template by name

**Usage**:
```jsx
import { getTemplate } from '../utils/cardTemplates';

const template = getTemplate('blank');
setCardData(template);
```

---

## 🎨 Styling

### Global Styles
**Path**: `src/index.css`

**Includes**:
- Tailwind base, components, utilities
- Custom component classes
- Adaptive Cards styling
- Focus indicators
- Animations

**Custom Classes**:
- `.card` - Card surface
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost` - Buttons
- `.input`, `.input-error` - Inputs
- `.label`, `.helper-text`, `.error-text` - Form labels
- `.focus-ring` - Focus indicator

---

## 📦 Entry Points

### main.jsx
**Path**: `src/main.jsx`

**Purpose**: React application entry point

**Responsibilities**:
- Mount React app
- Strict mode wrapper
- Import global styles

---

### App.jsx
**Path**: `src/App.jsx`

**Purpose**: Root application component

**Responsibilities**:
- Wrap app in AppProvider
- Render Layout

---

## 🔄 Data Flow

```
User Input
    ↓
Screen Component
    ↓
Context Action
    ↓
Update State
    ↓
Re-render Components
    ↓
Updated UI
```

**Example**: Posting a card
```
1. User clicks "Post Card" button
2. PreviewPost calls postCard(cardJson)
3. Context makes API call to Webex
4. Context updates loading state
5. All components re-render with loading indicator
6. API responds
7. Context updates postStatus state
8. PreviewPost shows success/error message
```

---

## 🎯 Common Patterns

### Accessing Global State
```jsx
import { useApp } from '../context/AppContext';

function MyComponent() {
  const { cardData, setCardData } = useApp();
  // Use state...
}
```

### Controlled Input
```jsx
<input
  value={cardData.headline}
  onChange={(e) => setCardData({ 
    ...cardData, 
    headline: e.target.value 
  })}
/>
```

### Conditional Rendering
```jsx
{loading ? (
  <Spinner />
) : error ? (
  <ErrorMessage error={error} />
) : (
  <Content />
)}
```

### Async Action
```jsx
const handlePost = async () => {
  const result = await postCard(cardJson);
  if (result.success) {
    // Handle success
  } else {
    // Handle error
  }
};
```

---

## 🚀 Quick Component Lookup

| Need to... | Use Component | Location |
|------------|--------------|----------|
| Edit bot settings | BotSetup | screens/BotSetup.jsx |
| Choose a space | SpaceSelector | screens/SpaceSelector.jsx |
| Build a card | CardBuilder | screens/CardBuilder.jsx |
| Post a card | PreviewPost | screens/PreviewPost.jsx |
| Edit with form | FormMode | builder/FormMode.jsx |
| Edit JSON | JsonMode | builder/JsonMode.jsx |
| Preview card | LivePreview | builder/LivePreview.jsx |
| Navigate steps | StepNavigation | StepNavigation.jsx |
| Access global state | useApp hook | context/AppContext.jsx |
| Validate input | validators | utils/validators.js |
| Get template | cardTemplates | utils/cardTemplates.js |

---

**Quick Reference Version**: 1.0  
**Last Updated**: December 2025

