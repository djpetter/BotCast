import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Current navigation step
  const [currentStep, setCurrentStep] = useState(0);

  // Bot configuration (session-only)
  const [botToken, setBotToken] = useState('');
  const [botConnected, setBotConnected] = useState(false);
  const [botInfo, setBotInfo] = useState(null);

  // Space selection
  const [spaces, setSpaces] = useState([]);
  const [selectedSpace, setSelectedSpace] = useState(null);

  // Card data
  const [cardData, setCardData] = useState({
    bannerImageUrl: '',
    headline: '',
    introduction: '',
    solutionDemos: [{ name: '', link: '' }],
    essentialDemos: [{ name: '', link: '' }]
  });

  // Editor mode
  const [editorMode, setEditorMode] = useState('form'); // 'form' or 'json'
  const [jsonContent, setJsonContent] = useState('');

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Clear session
  const clearSession = useCallback(() => {
    setBotToken('');
    setBotConnected(false);
    setBotInfo(null);
    setSpaces([]);
    setSelectedSpace(null);
    setCardData({
      bannerImageUrl: '',
      headline: '',
      introduction: '',
      solutionDemos: [{ name: '', link: '' }],
      essentialDemos: [{ name: '', link: '' }]
    });
    setJsonContent('');
    setCurrentStep(0);
    setError(null);
  }, []);

  // Change bot (keeps card data)
  const changeBot = useCallback(() => {
    setBotToken('');
    setBotConnected(false);
    setBotInfo(null);
    setSpaces([]);
    setSelectedSpace(null);
    setCurrentStep(0);
    setError(null);
    // Note: cardData and jsonContent are preserved
  }, []);

  // Change space (keeps bot and card data)
  const changeSpace = useCallback(() => {
    setSelectedSpace(null);
    setCurrentStep(1);
    setError(null);
    // Note: botToken, botInfo, spaces, cardData, and jsonContent are preserved
  }, []);

  // Test bot connection
  const testBotConnection = useCallback(async (token) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('https://webexapis.com/v1/people/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Invalid bot token or connection failed');
      }

      const data = await response.json();
      
      setBotInfo(data);
      setBotConnected(true);
      setBotToken(token);
      
      // Fetch spaces
      await fetchSpaces(token);
      
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch spaces bot belongs to
  const fetchSpaces = useCallback(async (token) => {
    try {
      const response = await fetch('https://webexapis.com/v1/rooms', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch spaces');
      }

      const data = await response.json();
      setSpaces(data.items || []);
      
    } catch (err) {
      console.error('Error fetching spaces:', err);
      setError(err.message);
    }
  }, []);

  // Post card to Webex space
  const postCard = useCallback(async (adaptiveCard) => {
    if (!selectedSpace || !botToken) {
      throw new Error('No space selected or bot not connected');
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('https://webexapis.com/v1/messages', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${botToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          roomId: selectedSpace.id,
          markdown: 'Adaptive Card',
          attachments: [
            {
              contentType: 'application/vnd.microsoft.card.adaptive',
              content: adaptiveCard
            }
          ]
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to post card');
      }

      const data = await response.json();
      return { success: true, data };
      
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [selectedSpace, botToken]);

  // Delete message from Webex space
  const deleteMessage = useCallback(async (messageId) => {
    if (!botToken) {
      throw new Error('Bot not connected');
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://webexapis.com/v1/messages/${messageId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${botToken}`,
        }
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to delete message');
      }

      return { success: true };
      
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [botToken]);

  const value = {
    // State
    currentStep,
    botToken,
    botConnected,
    botInfo,
    spaces,
    selectedSpace,
    cardData,
    editorMode,
    jsonContent,
    loading,
    error,

    // Actions
    setCurrentStep,
    setBotToken,
    setSelectedSpace,
    setCardData,
    setEditorMode,
    setJsonContent,
    setError,
    clearSession,
    changeBot,
    changeSpace,
    testBotConnection,
    postCard,
    deleteMessage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

