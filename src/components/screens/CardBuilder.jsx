import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, ArrowRight, Code, FileText, Plus, X, ExternalLink } from 'lucide-react';
import FormMode from '../builder/FormMode';
import JsonMode from '../builder/JsonMode';
import LivePreview from '../builder/LivePreview';

export default function CardBuilder() {
  const { editorMode, setEditorMode, cardData, setCardData, setCurrentStep } = useApp();
  const [activeTab, setActiveTab] = useState('form');

  useEffect(() => {
    setEditorMode(activeTab);
  }, [activeTab, setEditorMode]);

  const handleContinue = () => {
    setCurrentStep(3);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-surface-900 mb-3">
              Build Your Adaptive Card
            </h2>
            <p className="text-surface-600 text-lg">
              Use the guided form or edit JSON directly
            </p>
          </div>
          <a
            href="https://developer.webex.com/buttons-and-cards-designer"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary text-sm flex items-center space-x-2 whitespace-nowrap"
            title="Open official Webex Adaptive Card Designer in new window"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Webex Card Designer (External)</span>
          </a>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="mb-6">
        <div className="card p-2 inline-flex space-x-2" role="tablist" aria-label="Editor mode">
          <button
            onClick={() => setActiveTab('form')}
            className={`
              px-4 py-2.5 rounded-lg font-medium transition-all flex items-center space-x-2
              focus-ring
              ${activeTab === 'form'
                ? 'bg-primary-600 text-white shadow-sm'
                : 'text-surface-600 hover:text-surface-900 hover:bg-surface-50'
              }
            `}
            role="tab"
            aria-selected={activeTab === 'form'}
            aria-controls="form-panel"
          >
            <FileText className="w-4 h-4" />
            <span>Guided Form</span>
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`
              px-4 py-2.5 rounded-lg font-medium transition-all flex items-center space-x-2
              focus-ring
              ${activeTab === 'json'
                ? 'bg-primary-600 text-white shadow-sm'
                : 'text-surface-600 hover:text-surface-900 hover:bg-surface-50'
              }
            `}
            role="tab"
            aria-selected={activeTab === 'json'}
            aria-controls="json-panel"
          >
            <Code className="w-4 h-4" />
            <span>JSON Editor</span>
          </button>
        </div>
      </div>

      {/* Split View: Editor + Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Editor Panel */}
        <div>
          {activeTab === 'form' ? (
            <div id="form-panel" role="tabpanel">
              <FormMode />
            </div>
          ) : (
            <div id="json-panel" role="tabpanel">
              <JsonMode />
            </div>
          )}
        </div>

        {/* Preview Panel */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <LivePreview />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentStep(1)}
          className="btn btn-secondary flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={handleContinue}
          className="btn btn-primary flex items-center space-x-2"
        >
          <span>Preview & Post</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

