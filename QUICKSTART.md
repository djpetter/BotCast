# Quick Start Guide

Get your Adaptive Card Builder running in 5 minutes.

## Prerequisites

- **Node.js** 18 or higher ([download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Webex Bot Token** ([create bot](https://developer.webex.com/my-apps/new/bot))

## Installation

```bash
# Navigate to project directory
cd "Bot app"

# Install dependencies
npm install
```

## Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## First Use

### Step 1: Create a Webex Bot
1. Go to [Webex Developer Portal](https://developer.webex.com/my-apps/new/bot)
2. Click "Create a Bot"
3. Fill in:
   - **Bot Name**: My Card Builder Bot
   - **Bot Username**: mycardbot (must be unique)
   - **Icon**: Upload or use default
   - **Description**: Bot for posting Adaptive Cards
4. Click "Add Bot"
5. **Copy the Bot Access Token** (you won't see it again!)

### Step 2: Add Bot to a Space
1. Open Webex Teams
2. Create a new space or select existing
3. Add people → Search for your bot username
4. Add the bot to the space

### Step 3: Use the Application
1. Open `http://localhost:3000`
2. Paste your bot token
3. Click "Test Connection"
4. Select the space you added the bot to
5. Build your card
6. Preview and post!

## Production Build

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### Port 3000 already in use
```bash
# Edit vite.config.js and change port, or:
npm run dev -- --port 3001
```

### Bot token invalid
- Verify token on [My Apps page](https://developer.webex.com/my-apps)
- Bot tokens don't expire, but can be regenerated
- If regenerated, old token stops working

### No spaces showing
- Ensure bot is added to at least one space
- Check bot has permission to read spaces
- Try refreshing the connection

### Build fails
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Tips

### Hot Reload
Changes to code automatically reload the browser. No need to refresh!

### Component Structure
```
src/
├── components/screens/  → Main app screens
├── components/builder/  → Card builder components
├── context/            → Global state
└── utils/              → Helper functions
```

### Styling
- Use Tailwind utility classes
- Custom components in `index.css`
- Theme config in `tailwind.config.js`

### State Management
All state in `src/context/AppContext.jsx`:
```javascript
const { botConnected, cardData, setCardData } = useApp();
```

## Common Tasks

### Add a new step to navigation
Edit `src/components/Layout.jsx`:
```javascript
const steps = [
  // ... existing steps
  { id: 4, title: 'New Step', component: NewStepComponent }
];
```

### Change color theme
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    600: '#your-color',
    // ...
  }
}
```

### Add validation
Use utilities in `src/utils/validators.js`:
```javascript
import { validateUrl, validateRequired } from '../utils/validators';

const result = validateUrl(url);
if (!result.valid) {
  setError(result.error);
}
```

## Next Steps

- Read [PROJECT_GUIDE.md](./PROJECT_GUIDE.md) for detailed architecture
- Read [SECURITY.md](./SECURITY.md) for security details
- Explore [Adaptive Cards Designer](https://adaptivecards.io/designer/)
- Check [Webex API Docs](https://developer.webex.com/docs/api/v1)

## Support

Having issues? Check:
1. Browser console for errors
2. Network tab for API failures
3. [Webex API Status](https://status.webex.com/)

---

**Happy Building! 🚀**

