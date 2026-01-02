# Adaptive Card Builder for Webex

A modern, security-first web application for creating and posting Adaptive Cards to Webex spaces.

## ✨ Features

- **Secure by Design**: Session-only storage, no persistence after tab close
- **Dual Edit Modes**: Guided form builder or raw JSON editor
- **Live Preview**: See your card as you build it
- **Modern UI**: Following Magnetic design principles
- **Accessible**: WCAG compliant with keyboard navigation
- **Zero Backend**: Pure client-side application

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Webex bot token ([create one here](https://developer.webex.com/my-apps/new/bot))

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Usage

1. **Connect Your Bot**: Enter your Webex bot token
2. **Select a Space**: Choose where to post your card
3. **Build Your Card**: Use the form or JSON editor
4. **Preview & Post**: Review and send to Webex

## 🔒 Security Features

- **No Persistence**: All data exists only in memory
- **Masked Inputs**: Tokens are hidden by default
- **Session-Only**: Data clears on refresh or tab close
- **No Storage**: No localStorage, cookies, or backend
- **Direct API Calls**: Communicates only with Webex APIs

## 🎨 Design System

Built with the Magnetic UI Kit principles:
- Soft surfaces with subtle depth
- Confident typography
- Calm, premium color palette
- Generous spacing
- Responsive interactions

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Cards**: Adaptive Cards SDK

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please follow the existing code style and design patterns.

