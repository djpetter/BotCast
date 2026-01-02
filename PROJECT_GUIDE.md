# Adaptive Card Builder - Project Guide

## 🎨 Design Philosophy

This application follows the **Magnetic UI Kit** design system with these core principles:

### Visual Design
- **Soft Surfaces**: Cards with subtle shadows and rounded corners
- **Confident Typography**: Clear hierarchy with Inter font family
- **Calm Colors**: Premium palette using primary blues and neutral grays
- **Generous Spacing**: Breathing room between elements
- **Responsive Interactions**: Smooth transitions and hover states

### UX Patterns
- **Progressive Disclosure**: Information revealed when needed
- **Inline Feedback**: No disruptive modals, contextual messages
- **Clear States**: Empty, loading, success, and error states
- **Keyboard First**: Full keyboard navigation support
- **Minimal Friction**: Fewest steps to accomplish goals

---

## 📁 Project Structure

```
Bot app/
├── public/                 # Static assets
│   └── vite.svg           # App icon
├── src/
│   ├── components/
│   │   ├── builder/       # Card building components
│   │   │   ├── FormMode.jsx       # Guided form editor
│   │   │   ├── JsonMode.jsx       # Raw JSON editor
│   │   │   └── LivePreview.jsx    # Real-time preview
│   │   ├── screens/       # Main application screens
│   │   │   ├── BotSetup.jsx       # Step 1: Bot connection
│   │   │   ├── SpaceSelector.jsx  # Step 2: Space selection
│   │   │   ├── CardBuilder.jsx    # Step 3: Card building
│   │   │   └── PreviewPost.jsx    # Step 4: Final preview & post
│   │   ├── Header.jsx     # App header with session controls
│   │   ├── Layout.jsx     # Main layout wrapper
│   │   └── StepNavigation.jsx     # Stepper navigation
│   ├── context/
│   │   └── AppContext.jsx # Global state management
│   ├── hooks/
│   │   └── useKeyboardShortcuts.js # Keyboard shortcuts hook
│   ├── utils/
│   │   ├── cardTemplates.js       # Predefined templates
│   │   └── validators.js          # Input validation
│   ├── App.jsx            # Root component
│   ├── index.css          # Global styles + Tailwind
│   └── main.jsx           # Application entry point
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind + Magnetic theme
├── postcss.config.js      # PostCSS configuration
├── .eslintrc.cjs          # ESLint rules
├── .gitignore             # Git ignore rules
├── README.md              # User documentation
├── SECURITY.md            # Security policy
└── PROJECT_GUIDE.md       # This file
```

---

## 🔄 Application Flow

### 1. Bot Setup Screen
**Purpose**: Securely connect the Webex bot

**Features**:
- Masked token input with show/hide toggle
- Connection validation
- Inline error handling
- Auto-advance on success
- Security reassurance messaging

**State Changes**:
- `botToken` → stores token in memory
- `botConnected` → enables next steps
- `botInfo` → displays bot details
- `spaces` → fetched automatically on success

### 2. Space Selector
**Purpose**: Choose destination Webex space

**Features**:
- Real-time search filtering
- Keyboard navigation
- Visual selection feedback
- Space type indicators (direct/group)

**State Changes**:
- `selectedSpace` → enables card building

### 3. Card Builder
**Purpose**: Create Adaptive Card content

**Features**:
- **Form Mode**: Guided form with sections
  - Headline (required)
  - Introduction (optional)
  - Solution Demos (repeatable)
  - Essential Demos (repeatable)
- **JSON Mode**: Direct JSON editing with validation
- **Live Preview**: Real-time rendering
- Toggle between modes preserves data

**State Changes**:
- `cardData` → updates from form inputs
- `jsonContent` → syncs with form mode
- `editorMode` → tracks active editor

### 4. Preview & Post
**Purpose**: Final review and posting

**Features**:
- Selected space summary
- Full card preview
- Post action with loading states
- Success/error feedback
- "Create Another" option

**Actions**:
- Posts to Webex via API
- Handles errors gracefully
- Allows iteration

---

## 🎯 Component Architecture

### State Management
**Location**: `src/context/AppContext.jsx`

**Strategy**: React Context API for global state

**Key State**:
```javascript
{
  // Navigation
  currentStep: number,
  
  // Bot
  botToken: string,
  botConnected: boolean,
  botInfo: object,
  
  // Spaces
  spaces: array,
  selectedSpace: object,
  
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
  error: string
}
```

**Key Actions**:
- `testBotConnection(token)` - Validates bot and fetches spaces
- `postCard(cardJson)` - Posts card to selected space
- `clearSession()` - Resets all state

### Component Patterns

#### Controlled Components
All form inputs are controlled by React state:
```jsx
<input
  value={cardData.headline}
  onChange={(e) => setCardData({ ...cardData, headline: e.target.value })}
/>
```

#### Accessibility
- Semantic HTML
- ARIA labels and roles
- Keyboard navigation
- Focus management
- Screen reader support

#### Error Handling
- Inline error messages
- Accessible error states
- Clear recovery paths

---

## 🔒 Security Implementation

### Session-Only Storage
```javascript
// ✅ Correct: In-memory state
const [botToken, setBotToken] = useState('');

// ❌ Never: Persistent storage
localStorage.setItem('botToken', token); // NEVER DO THIS
```

### Token Masking
```jsx
<input
  type={showToken ? 'text' : 'password'}
  autoComplete="off"
/>
```

### API Communication
```javascript
// Direct HTTPS calls to Webex only
fetch('https://webexapis.com/v1/...', {
  headers: {
    'Authorization': `Bearer ${botToken}`
  }
})
```

### Security Rule Compliance

✅ **No Hardcoded Credentials**: All tokens from user input  
✅ **No Persistence**: State clears on refresh  
✅ **Secure Transport**: HTTPS only  
✅ **Input Validation**: All inputs validated  
✅ **XSS Prevention**: React's built-in escaping  

---

## 🎨 Styling System

### Tailwind Configuration
**File**: `tailwind.config.js`

**Custom Theme**:
```javascript
colors: {
  primary: { /* Magnetic blue palette */ },
  surface: { /* Neutral gray palette */ }
},
boxShadow: {
  'soft': /* Subtle elevation */,
  'soft-lg': /* Medium elevation */,
  'soft-xl': /* High elevation */
}
```

### Component Classes
**File**: `src/index.css`

**Reusable Patterns**:
- `.card` - Base card surface
- `.btn` + variants - Button styles
- `.input` - Form input base
- `.label` - Form label
- `.focus-ring` - Keyboard focus indicator

### Design Tokens
- **Spacing**: 4px base unit (Tailwind default)
- **Border Radius**: 8px (`.rounded-lg`), 12px (`.rounded-xl`)
- **Shadows**: Soft, multi-layer shadows
- **Typography**: Inter font family, clear hierarchy

---

## ♿ Accessibility Features

### Keyboard Navigation
- Tab order follows visual flow
- All interactive elements keyboard accessible
- Skip links for main content
- Escape to dismiss overlays

### Screen Readers
- Semantic HTML (`nav`, `main`, `section`)
- ARIA labels for icons-only buttons
- ARIA live regions for status updates
- ARIA invalid for error states

### Visual Accessibility
- WCAG AA contrast ratios
- Clear focus indicators (2px blue ring)
- No color-only communication
- Text alternatives for icons

### Testing
```bash
# Lighthouse accessibility audit
npm run build
npm run preview
# Run Lighthouse in Chrome DevTools
```

---

## 🚀 Development Workflow

### Setup
```bash
npm install
npm run dev
```

### Development
- Hot module replacement (HMR) enabled
- ESLint for code quality
- React DevTools for debugging

### Building
```bash
npm run build    # Production build
npm run preview  # Preview production build
```

### Code Style
- Functional components with hooks
- Prop drilling avoided via Context
- Clear component responsibilities
- Descriptive variable names

---

## 🔌 API Integration

### Webex APIs Used

#### 1. Get Bot Identity
```javascript
GET https://webexapis.com/v1/people/me
Authorization: Bearer {token}
```
**Purpose**: Validate token and get bot info

#### 2. List Spaces
```javascript
GET https://webexapis.com/v1/rooms
Authorization: Bearer {token}
```
**Purpose**: Get spaces bot belongs to

#### 3. Post Message
```javascript
POST https://webexapis.com/v1/messages
Authorization: Bearer {token}
Content-Type: application/json

{
  "roomId": "...",
  "markdown": "Adaptive Card",
  "attachments": [{
    "contentType": "application/vnd.microsoft.card.adaptive",
    "content": { /* Adaptive Card JSON */ }
  }]
}
```
**Purpose**: Post Adaptive Card to space

### Error Handling
- Network errors caught and displayed
- API errors extracted and shown
- Graceful degradation
- Clear user guidance

---

## 📦 Dependencies

### Production
- **react** (18.2.0) - UI library
- **react-dom** (18.2.0) - React DOM renderer
- **adaptivecards** (3.0.3) - Adaptive Cards SDK
- **lucide-react** (0.294.0) - Icon library

### Development
- **vite** (5.0.8) - Build tool
- **tailwindcss** (3.3.6) - CSS framework
- **eslint** (8.55.0) - Linting

### Why These?
- **Minimal bundle size**: Only essential libraries
- **Modern tooling**: Vite for fast builds
- **Type safety**: ESLint for code quality
- **Accessibility**: Lucide for semantic icons

---

## 🧪 Testing Considerations

### Manual Testing Checklist
- [ ] Bot token validation
- [ ] Space search and selection
- [ ] Form mode data entry
- [ ] JSON mode validation
- [ ] Live preview updates
- [ ] Card posting
- [ ] Error states
- [ ] Session clearing
- [ ] Keyboard navigation
- [ ] Screen reader compatibility

### Edge Cases
- Empty card data
- Invalid JSON
- Network failures
- Invalid token
- No spaces available
- Long space names
- Special characters in input

---

## 🎯 Future Enhancements

### Potential Features
1. **Card Templates**: Pre-built card templates
2. **Image Upload**: Add images to cards
3. **Action Buttons**: Interactive card actions
4. **Draft Saving**: Optional temporary draft storage
5. **History**: Recently used cards (session-only)
6. **Bulk Post**: Post to multiple spaces
7. **Scheduling**: Schedule card posts
8. **Analytics**: See card engagement (if Webex supports)

### Technical Improvements
1. **Unit Tests**: Jest + React Testing Library
2. **E2E Tests**: Playwright
3. **TypeScript**: Type safety
4. **i18n**: Internationalization
5. **Dark Mode**: Theme toggle
6. **PWA**: Offline capability

---

## 📞 Support

### Common Issues

**Issue**: Bot token not working
**Solution**: Verify token on [Webex Developer Portal](https://developer.webex.com/my-apps)

**Issue**: No spaces showing
**Solution**: Add bot to at least one Webex space first

**Issue**: Preview not rendering
**Solution**: Check JSON format in console, ensure valid Adaptive Card schema

**Issue**: Post fails
**Solution**: Check bot has permission to post in selected space

### Resources
- [Webex API Documentation](https://developer.webex.com/docs/api/v1)
- [Adaptive Cards Designer](https://adaptivecards.io/designer/)
- [Magnetic UI Kit](https://ui8.net/harpen-design/products/magnetic)

---

## 📄 License

MIT License - Feel free to use, modify, and distribute.

---

**Built with ❤️ following Magnetic design principles**

