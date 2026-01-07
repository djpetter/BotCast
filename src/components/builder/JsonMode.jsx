import { useApp } from '../../context/AppContext';
import { useState, useEffect } from 'react';
import { AlertCircle, Upload, CheckCircle } from 'lucide-react';
import { generateAdaptiveCard } from '../../utils/cardGenerator';

export default function JsonMode() {
  const { cardData, setCardData, jsonContent, setJsonContent, editorMode } = useApp();
  const [jsonError, setJsonError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [manuallyEdited, setManuallyEdited] = useState(false);

  // Sync JSON with form data when switching to JSON mode (unless manually edited)
  useEffect(() => {
    if (editorMode === 'json' && !manuallyEdited) {
      const adaptiveCard = generateAdaptiveCard(cardData);
      const newJson = JSON.stringify(adaptiveCard, null, 2);
      setJsonContent(newJson);
    }
  }, [editorMode, cardData, manuallyEdited, setJsonContent]);

  const handleJsonChange = (value) => {
    setJsonContent(value);
    setJsonError('');
    setShowSuccess(false);
    setManuallyEdited(true); // Mark as manually edited

    // Try to parse and validate JSON
    try {
      const parsed = JSON.parse(value);
      
      // Basic validation
      if (!parsed.type || parsed.type !== 'AdaptiveCard') {
        setJsonError('JSON must be a valid Adaptive Card with type: "AdaptiveCard"');
        return;
      }

      if (!parsed.version) {
        setJsonError('Adaptive Card must have a version field');
        return;
      }

      if (!parsed.body || !Array.isArray(parsed.body)) {
        setJsonError('Adaptive Card must have a body array');
        return;
      }

      // Update cardData from JSON (basic reverse mapping)
      updateCardDataFromJson(parsed, setCardData);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      
    } catch (err) {
      if (value.trim()) {
        setJsonError(err.message);
      }
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        handleJsonChange(content);
      }
    };
    reader.readAsText(file);
  };

  const formatJson = () => {
    try {
      const parsed = JSON.parse(jsonContent);
      const formatted = JSON.stringify(parsed, null, 2);
      setJsonContent(formatted);
      setManuallyEdited(true);
    } catch (err) {
      // Already has error state
    }
  };

  const syncFromForm = () => {
    setManuallyEdited(false);
    const adaptiveCard = generateAdaptiveCard(cardData);
    const newJson = JSON.stringify(adaptiveCard, null, 2);
    setJsonContent(newJson);
    setJsonError('');
  };

  return (
    <div className="card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-surface-900">
          JSON Editor
        </h3>
        <div className="flex items-center space-x-2">
          {showSuccess && (
            <div className="flex items-center space-x-1.5 text-green-600 text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>Valid JSON</span>
            </div>
          )}
          {manuallyEdited && (
            <button
              onClick={syncFromForm}
              className="btn btn-ghost text-sm text-primary-600"
              title="Sync from form data"
            >
              ↻ Sync from Form
            </button>
          )}
          <label className="btn btn-ghost text-sm cursor-pointer">
            <Upload className="w-4 h-4 mr-1.5" />
            Import
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
              aria-label="Upload JSON file"
            />
          </label>
          <button
            onClick={formatJson}
            className="btn btn-ghost text-sm"
            disabled={!!jsonError}
          >
            Format
          </button>
        </div>
      </div>

      {/* JSON Editor */}
      <div>
        <textarea
          value={jsonContent}
          onChange={(e) => handleJsonChange(e.target.value)}
          className={`
            input font-mono text-sm resize-none
            ${jsonError ? 'input-error' : ''}
          `}
          rows={25}
          spellCheck={false}
          aria-label="JSON content editor"
          aria-describedby={jsonError ? 'json-error' : undefined}
          aria-invalid={!!jsonError}
        />
      </div>

      {/* Error Display */}
      {jsonError && (
        <div id="json-error" className="flex items-start space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-900 mb-1">Invalid JSON</p>
            <p className="text-sm text-red-700">{jsonError}</p>
          </div>
        </div>
      )}

      {/* Help Text */}
      <div className="text-sm text-surface-600 bg-surface-50 p-4 rounded-lg border border-surface-200">
        <p className="font-medium text-surface-900 mb-2">
          {manuallyEdited ? '⚡ JSON Editor Mode' : '🔄 Synced with Form'}
        </p>
        <ul className="space-y-1 list-disc list-inside">
          <li>JSON {manuallyEdited ? 'has manual edits' : 'auto-syncs from form data'}</li>
          <li>Edit directly or import from a file</li>
          <li>Changes are validated in real-time</li>
          <li>Switch back to form mode to use the guided builder</li>
          {manuallyEdited && (
            <li className="text-primary-600 font-medium">Click "↻ Sync from Form" to reset from form data</li>
          )}
        </ul>
        <div className="mt-3 pt-3 border-t border-surface-200">
          <a
            href="https://developer.webex.com/buttons-and-cards-designer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center space-x-1"
          >
            <span>Try the official Webex Card Designer</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

// Helper function to extract form data from JSON
function updateCardDataFromJson(json, setCardData) {
  const newCardData = {
    bannerImageUrl: '',
    headline: '',
    introduction: '',
    solutionDemos: [],
    essentialDemos: []
  };

  // Extract banner image
  const imageItem = json.body?.find(item => item.type === 'Image');
  if (imageItem) {
    newCardData.bannerImageUrl = imageItem.url || '';
  }

  // Find main container
  const mainContainer = json.body?.find(item => item.type === 'Container');
  if (mainContainer?.items) {
    // Extract headline (first bold TextBlock)
    const headlineItem = mainContainer.items.find(item => 
      item.type === 'TextBlock' && item.weight === 'Bolder'
    );
    if (headlineItem) {
      newCardData.headline = headlineItem.text || '';
    }

    // Extract introduction (second TextBlock without bold)
    const introItem = mainContainer.items.find((item, i) => 
      item.type === 'TextBlock' && item.weight !== 'Bolder' && i > 0
    );
    if (introItem) {
      newCardData.introduction = introItem.text || '';
    }

    // Extract Solution Demos
    const solutionContainer = mainContainer.items.find(item =>
      item.type === 'Container' && 
      item.items?.some(subItem => subItem.text === 'dCloud Solution Demo')
    );
    if (solutionContainer?.items) {
      const columnSets = solutionContainer.items.filter(item => item.type === 'ColumnSet');
      columnSets.forEach(columnSet => {
        const demo = extractDemoFromColumnSet(columnSet);
        if (demo.name) {
          newCardData.solutionDemos.push(demo);
        }
      });
    }
  }

  // Extract Essential Demos from separate containers
  const essentialContainer = json.body?.find(item =>
    item.type === 'Container' &&
    item.items?.some(subItem => subItem.text === 'dCloud Essentials Demo')
  );
  if (essentialContainer?.items) {
    const columnSets = essentialContainer.items.filter(item => item.type === 'ColumnSet');
    columnSets.forEach(columnSet => {
      const demo = extractDemoFromColumnSet(columnSet);
      if (demo.name) {
        newCardData.essentialDemos.push(demo);
      }
    });
  }

  // Extract remaining ColumnSets as Essential Demos
  const remainingColumnSets = json.body?.filter(item => item.type === 'ColumnSet') || [];
  remainingColumnSets.forEach(columnSet => {
    const demo = extractDemoFromColumnSet(columnSet);
    if (demo.name && !newCardData.essentialDemos.some(d => d.name === demo.name)) {
      newCardData.essentialDemos.push(demo);
    }
  });

  // Ensure at least one empty demo in each section
  if (newCardData.solutionDemos.length === 0) {
    newCardData.solutionDemos.push({ name: '', link: '' });
  }
  if (newCardData.essentialDemos.length === 0) {
    newCardData.essentialDemos.push({ name: '', link: '' });
  }

  setCardData(newCardData);
}

// Helper to extract demo info from ColumnSet
function extractDemoFromColumnSet(columnSet) {
  const demo = { name: '', link: '' };
  
  if (columnSet.columns && columnSet.columns.length >= 2) {
    // Get name from first column
    const nameColumn = columnSet.columns[0];
    const nameText = nameColumn.items?.find(item => item.type === 'TextBlock');
    if (nameText) {
      demo.name = nameText.text || '';
    }

    // Get link from second column's action
    const actionColumn = columnSet.columns[1];
    const actionSet = actionColumn.items?.find(item => item.type === 'ActionSet');
    const action = actionSet?.actions?.[0];
    if (action?.type === 'Action.OpenUrl') {
      demo.link = action.url || '';
    }
  }

  return demo;
}

