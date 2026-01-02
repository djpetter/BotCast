import { useApp } from '../../context/AppContext';
import { Plus, X } from 'lucide-react';

export default function FormMode() {
  const { cardData, setCardData } = useApp();

  const handleFieldChange = (field, value) => {
    setCardData({ ...cardData, [field]: value });
  };

  const handleDemoChange = (section, index, field, value) => {
    const newDemos = [...cardData[section]];
    newDemos[index] = { ...newDemos[index], [field]: value };
    setCardData({ ...cardData, [section]: newDemos });
  };

  const addDemo = (section) => {
    const newDemos = [...cardData[section], { name: '', link: '' }];
    setCardData({ ...cardData, [section]: newDemos });
  };

  const removeDemo = (section, index) => {
    const newDemos = cardData[section].filter((_, i) => i !== index);
    // Keep at least one demo entry
    if (newDemos.length === 0) {
      newDemos.push({ name: '', link: '' });
    }
    setCardData({ ...cardData, [section]: newDemos });
  };

  return (
    <div className="card p-6 space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-surface-900 mb-6">
          Card Content
        </h3>

        {/* Banner Image */}
        <div className="mb-6">
          <label htmlFor="bannerImage" className="label">
            Banner Image URL
          </label>
          <input
            id="bannerImage"
            type="url"
            value={cardData.bannerImageUrl}
            onChange={(e) => handleFieldChange('bannerImageUrl', e.target.value)}
            placeholder="https://example.com/banner-image.png"
            className="input"
          />
          <p className="helper-text">
            Optional banner image displayed at the top of your card
          </p>
        </div>

        {/* Headline */}
        <div className="mb-6">
          <label htmlFor="headline" className="label">
            Headline
            <span className="text-red-500 ml-1" aria-label="required">*</span>
          </label>
          <textarea
            id="headline"
            value={cardData.headline}
            onChange={(e) => handleFieldChange('headline', e.target.value)}
            placeholder="Enter card headline... (use \n for line breaks)"
            className="input resize-none"
            rows={2}
            required
          />
          <p className="helper-text">
            The main title of your card. Use <code className="text-xs bg-surface-100 px-1 rounded">\n</code> for line breaks
          </p>
        </div>

        {/* Introduction */}
        <div className="mb-6">
          <label htmlFor="introduction" className="label">
            Introduction
          </label>
          <textarea
            id="introduction"
            value={cardData.introduction}
            onChange={(e) => handleFieldChange('introduction', e.target.value)}
            placeholder="Enter introduction text... (supports markdown: \n for line breaks, **bold**, *italic*)"
            rows={4}
            className="input resize-none"
          />
          <p className="helper-text">
            Optional introductory text. Supports markdown: <code className="text-xs bg-surface-100 px-1 rounded">\n</code> (line break), <code className="text-xs bg-surface-100 px-1 rounded">**bold**</code>, <code className="text-xs bg-surface-100 px-1 rounded">*italic*</code>
          </p>
        </div>
      </div>

      {/* Solution Demos Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-base font-semibold text-surface-900">
            Solution Demos
          </h4>
          <button
            onClick={() => addDemo('solutionDemos')}
            className="btn btn-ghost text-sm flex items-center space-x-1.5"
            aria-label="Add solution demo"
          >
            <Plus className="w-4 h-4" />
            <span>Add Demo</span>
          </button>
        </div>

        <div className="space-y-4">
          {cardData.solutionDemos.map((demo, index) => (
            <div
              key={index}
              className="p-4 bg-surface-50 rounded-lg border border-surface-200 space-y-3"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-surface-600">
                  Demo {index + 1}
                </span>
                {cardData.solutionDemos.length > 1 && (
                  <button
                    onClick={() => removeDemo('solutionDemos', index)}
                    className="text-surface-400 hover:text-red-600 focus-ring rounded p-1"
                    aria-label={`Remove solution demo ${index + 1}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div>
                <label htmlFor={`solution-name-${index}`} className="label text-xs">
                  Name
                </label>
                <input
                  id={`solution-name-${index}`}
                  type="text"
                  value={demo.name}
                  onChange={(e) => handleDemoChange('solutionDemos', index, 'name', e.target.value)}
                  placeholder="Demo name..."
                  className="input"
                />
              </div>

              <div>
                <label htmlFor={`solution-link-${index}`} className="label text-xs">
                  Link (URL)
                </label>
                <input
                  id={`solution-link-${index}`}
                  type="url"
                  value={demo.link}
                  onChange={(e) => handleDemoChange('solutionDemos', index, 'link', e.target.value)}
                  placeholder="https://..."
                  className="input"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Essential Demos Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-base font-semibold text-surface-900">
            Essential Demos
          </h4>
          <button
            onClick={() => addDemo('essentialDemos')}
            className="btn btn-ghost text-sm flex items-center space-x-1.5"
            aria-label="Add essential demo"
          >
            <Plus className="w-4 h-4" />
            <span>Add Demo</span>
          </button>
        </div>

        <div className="space-y-4">
          {cardData.essentialDemos.map((demo, index) => (
            <div
              key={index}
              className="p-4 bg-surface-50 rounded-lg border border-surface-200 space-y-3"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-surface-600">
                  Demo {index + 1}
                </span>
                {cardData.essentialDemos.length > 1 && (
                  <button
                    onClick={() => removeDemo('essentialDemos', index)}
                    className="text-surface-400 hover:text-red-600 focus-ring rounded p-1"
                    aria-label={`Remove essential demo ${index + 1}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div>
                <label htmlFor={`essential-name-${index}`} className="label text-xs">
                  Name
                </label>
                <input
                  id={`essential-name-${index}`}
                  type="text"
                  value={demo.name}
                  onChange={(e) => handleDemoChange('essentialDemos', index, 'name', e.target.value)}
                  placeholder="Demo name..."
                  className="input"
                />
              </div>

              <div>
                <label htmlFor={`essential-link-${index}`} className="label text-xs">
                  Link (URL)
                </label>
                <input
                  id={`essential-link-${index}`}
                  type="url"
                  value={demo.link}
                  onChange={(e) => handleDemoChange('essentialDemos', index, 'link', e.target.value)}
                  placeholder="https://..."
                  className="input"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

