import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Eye, EyeOff, CheckCircle, AlertCircle, Shield, ArrowRight, Info } from 'lucide-react';

export default function BotSetup() {
  const { botToken, botConnected, botInfo, loading, error, cardData, testBotConnection, setCurrentStep } = useApp();
  const hasCardData = cardData.headline || cardData.introduction || 
                       cardData.solutionDemos.some(d => d.name) || 
                       cardData.essentialDemos.some(d => d.name);
  const [tokenInput, setTokenInput] = useState(botToken);
  const [showToken, setShowToken] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleTest = async () => {
    setLocalError('');
    
    if (!tokenInput.trim()) {
      setLocalError('Please enter a bot token');
      return;
    }

    const result = await testBotConnection(tokenInput);
    
    if (result.success) {
      // Auto-advance to next step after successful connection
      setTimeout(() => {
        setCurrentStep(1);
      }, 1500);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleTest();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-surface-900 mb-3">
          Connect Your Bot
        </h2>
        <p className="text-surface-600 text-lg">
          Enter your Webex bot token to get started
        </p>
      </div>

      {/* Card Data Preserved Notice */}
      {hasCardData && (
        <div className="card p-4 bg-blue-50 border-blue-200 mb-6 animate-slide-up">
          <div className="flex items-start space-x-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-blue-900 mb-1">
                Your card design is preserved
              </p>
              <p className="text-blue-700">
                Connect a different bot to post the same card to a different space.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Card */}
      <div className="card p-8 mb-6">
        {!botConnected ? (
          <div className="space-y-6">
            {/* Token Input */}
            <div>
              <label htmlFor="bot-token" className="label">
                Bot Access Token
              </label>
              <div className="relative">
                <input
                  id="bot-token"
                  type={showToken ? 'text' : 'password'}
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your bot token..."
                  className={`input pr-12 ${localError || error ? 'input-error' : ''}`}
                  disabled={loading}
                  autoComplete="off"
                  aria-describedby="token-description token-error"
                  aria-invalid={!!(localError || error)}
                />
                <button
                  type="button"
                  onClick={() => setShowToken(!showToken)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 focus-ring rounded p-1"
                  aria-label={showToken ? 'Hide token' : 'Show token'}
                  disabled={loading}
                >
                  {showToken ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {(localError || error) && (
                <p id="token-error" className="error-text flex items-center space-x-1.5">
                  <AlertCircle className="w-4 h-4" />
                  <span>{localError || error}</span>
                </p>
              )}
              
              <p id="token-description" className="helper-text">
                Your token is stored in memory only and never persists
              </p>
            </div>

            {/* Primary Action */}
            <button
              onClick={handleTest}
              disabled={loading || !tokenInput.trim()}
              className="btn btn-primary w-full text-base py-3"
            >
              {loading ? (
                <span className="flex items-center justify-center space-x-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Testing connection...</span>
                </span>
              ) : (
                'Test Connection'
              )}
            </button>
          </div>
        ) : (
          <div className="text-center space-y-6 animate-slide-up">
            {/* Success State */}
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-surface-900 mb-2">
                Bot Connected Successfully
              </h3>
              <p className="text-surface-600">
                Connected as <span className="font-medium text-surface-900">{botInfo?.displayName}</span>
              </p>
            </div>

            {/* Bot Info */}
            {botInfo && (
              <div className="bg-surface-50 rounded-lg p-4 border border-surface-200">
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-surface-600">Email:</dt>
                    <dd className="text-surface-900 font-medium">{botInfo.emails?.[0]}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-surface-600">Status:</dt>
                    <dd className="text-green-600 font-medium">Active</dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Next Step */}
            <button
              onClick={() => setCurrentStep(1)}
              className="btn btn-primary w-full text-base py-3 flex items-center justify-center space-x-2"
            >
              <span>Continue to Space Selection</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Security Notice */}
      <div className="card p-5 bg-primary-50 border-primary-100">
        <div className="flex space-x-3">
          <Shield className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-primary-900 mb-1">
              Your data is secure
            </p>
            <p className="text-primary-700 leading-relaxed">
              All credentials and data exist only in memory. Nothing is stored in localStorage, 
              cookies, or sent to any server other than Webex APIs. Your session is cleared 
              automatically when you close this tab or refresh the page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

