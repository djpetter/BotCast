import { useApp } from '../context/AppContext';
import { Shield, X, RefreshCw, Users } from 'lucide-react';

export default function Header() {
  const { botConnected, selectedSpace, currentStep, clearSession, changeBot, changeSpace } = useApp();

  return (
    <header className="bg-white border-b border-surface-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-soft">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-surface-900">
                Adaptive Card Builder
              </h1>
              <p className="text-xs text-surface-500">
                for Webex
              </p>
            </div>
          </div>

          {/* Session Status and Actions */}
          <div className="flex items-center space-x-3">
            {/* Security Indicator */}
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-surface-50 rounded-lg border border-surface-200">
              <Shield className="w-4 h-4 text-surface-500" />
              <span className="text-xs text-surface-600 font-medium">
                Session-only
              </span>
            </div>

            {/* Change Space Button */}
            {selectedSpace && currentStep >= 2 && (
              <button
                onClick={changeSpace}
                className="btn btn-ghost text-sm flex items-center space-x-1.5"
                aria-label="Change space (keeps card data)"
                title="Change destination space"
              >
                <Users className="w-4 h-4" />
                <span>Change Space</span>
              </button>
            )}

            {/* Change Bot Button */}
            {botConnected && currentStep >= 1 && (
              <button
                onClick={changeBot}
                className="btn btn-ghost text-sm flex items-center space-x-1.5"
                aria-label="Change bot (keeps card data)"
                title="Connect different bot"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Change Bot</span>
              </button>
            )}

            {/* Clear Session Button */}
            {botConnected && (
              <button
                onClick={clearSession}
                className="btn btn-ghost text-sm flex items-center space-x-1.5 text-red-600 hover:text-red-700"
                aria-label="Clear session and reset all data"
                title="Clear everything"
              >
                <X className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

