import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Eye, AlertCircle } from 'lucide-react';
import * as AdaptiveCards from 'adaptivecards';
import { generateAdaptiveCard } from '../../utils/cardGenerator';

export default function LivePreview() {
  const { cardData, jsonContent, editorMode } = useApp();
  const previewRef = useRef(null);
  const [previewError, setPreviewError] = useState('');

  useEffect(() => {
    if (!previewRef.current) return;

    // Clear previous content
    previewRef.current.innerHTML = '';
    setPreviewError('');

    try {
      let cardJson;

      // Get card JSON based on current mode
      if (editorMode === 'json' && jsonContent) {
        try {
          cardJson = JSON.parse(jsonContent);
        } catch (err) {
          setPreviewError('Invalid JSON format');
          return;
        }
      } else {
        // Generate from form data
        cardJson = generateAdaptiveCard(cardData);
      }

      // Create and render the card
      const adaptiveCard = new AdaptiveCards.AdaptiveCard();
      
      // Parse the card
      adaptiveCard.parse(cardJson);

      // Render the card
      const renderedCard = adaptiveCard.render();

      if (renderedCard) {
        previewRef.current.appendChild(renderedCard);
      } else {
        setPreviewError('Failed to render card');
      }
    } catch (err) {
      setPreviewError(err.message || 'Error rendering card');
    }
  }, [cardData, jsonContent, editorMode]);

  return (
    <div className="card p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Eye className="w-5 h-5 text-surface-600" />
        <h3 className="text-lg font-semibold text-surface-900">
          Live Preview
        </h3>
      </div>

      {/* Preview Container */}
      <div className="bg-surface-50 rounded-lg border border-surface-200 p-6 min-h-[400px]">
        {previewError ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <h4 className="text-lg font-medium text-surface-900 mb-2">
              Preview Error
            </h4>
            <p className="text-surface-600 max-w-sm">
              {previewError}
            </p>
          </div>
        ) : (
          <div
            ref={previewRef}
            className="adaptive-card-container"
            style={{
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            }}
          />
        )}
      </div>

      {/* Info Text */}
      <p className="text-xs text-surface-500 mt-3">
        This preview shows how your card will appear in Webex
      </p>
    </div>
  );
}

