import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Users, Lock, CheckCircle, ArrowRight, ArrowLeft, Info } from 'lucide-react';

export default function SpaceSelector() {
  const { spaces, selectedSpace, setSelectedSpace, setCurrentStep, loading, cardData, botConnected } = useApp();
  const hasCardData = cardData.headline || cardData.introduction || 
                       cardData.solutionDemos.some(d => d.name) || 
                       cardData.essentialDemos.some(d => d.name);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter spaces based on search
  const filteredSpaces = useMemo(() => {
    if (!searchQuery.trim()) return spaces;
    
    const query = searchQuery.toLowerCase();
    return spaces.filter(space => 
      space.title?.toLowerCase().includes(query)
    );
  }, [spaces, searchQuery]);

  const handleSelectSpace = (space) => {
    setSelectedSpace(space);
  };

  const handleContinue = () => {
    if (selectedSpace) {
      setCurrentStep(2);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-surface-900 mb-3">
          Select a Webex Space
        </h2>
        <p className="text-surface-600 text-lg">
          Choose where you want to post your Adaptive Card
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Not Connected Warning */}
        {!botConnected && (
          <div className="card p-4 bg-yellow-50 border-yellow-200 animate-slide-up">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-yellow-900 mb-1">
                  Bot not connected
                </p>
                <p className="text-yellow-700">
                  You can still design your card! Connect a bot when you're ready to post.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Card Data Preserved Notice */}
        {hasCardData && botConnected && (
          <div className="card p-4 bg-blue-50 border-blue-200 animate-slide-up">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900 mb-1">
                  Your card design is preserved
                </p>
                <p className="text-blue-700">
                  Select a different space to post the same card elsewhere.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="card p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              type="text"
              placeholder="Search spaces..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-12"
              aria-label="Search spaces"
            />
          </div>
          
          {spaces.length > 0 && (
            <p className="text-sm text-surface-500 mt-3">
              Showing {filteredSpaces.length} of {spaces.length} spaces
            </p>
          )}
        </div>

        {/* Spaces List */}
        <div className="card p-6">
          {!botConnected ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-surface-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-surface-900 mb-2">
                Connect your bot first
              </h3>
              <p className="text-surface-600 mb-4">
                Go to Bot Setup to connect, or skip to Card Builder to design your card.
              </p>
              <div className="flex justify-center space-x-3">
                <button
                  onClick={() => setCurrentStep(0)}
                  className="btn btn-primary"
                >
                  Go to Bot Setup
                </button>
                <button
                  onClick={() => setCurrentStep(2)}
                  className="btn btn-secondary"
                >
                  Skip to Card Builder
                </button>
              </div>
            </div>
          ) : loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-shimmer h-20 rounded-lg" />
              ))}
            </div>
          ) : filteredSpaces.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-surface-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-surface-900 mb-2">
                {searchQuery ? 'No spaces found' : 'No spaces available'}
              </h3>
              <p className="text-surface-600">
                {searchQuery 
                  ? 'Try adjusting your search query'
                  : 'Your bot needs to be added to at least one Webex space'
                }
              </p>
            </div>
          ) : (
            <div 
              className="space-y-2 max-h-[500px] overflow-y-auto"
              role="listbox"
              aria-label="Available Webex spaces"
            >
              {filteredSpaces.map((space) => {
                const isSelected = selectedSpace?.id === space.id;
                const isDirect = space.type === 'direct';
                
                return (
                  <button
                    key={space.id}
                    onClick={() => handleSelectSpace(space)}
                    className={`
                      w-full text-left p-4 rounded-lg border-2 transition-all
                      focus-ring group
                      ${isSelected 
                        ? 'border-primary-500 bg-primary-50 shadow-soft' 
                        : 'border-surface-200 hover:border-surface-300 hover:bg-surface-50'
                      }
                    `}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1 min-w-0">
                        {/* Icon */}
                        <div 
                          className={`
                            w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                            ${isSelected ? 'bg-primary-100' : 'bg-surface-100 group-hover:bg-surface-200'}
                          `}
                        >
                          {isDirect ? (
                            <Lock className={`w-5 h-5 ${isSelected ? 'text-primary-600' : 'text-surface-600'}`} />
                          ) : (
                            <Users className={`w-5 h-5 ${isSelected ? 'text-primary-600' : 'text-surface-600'}`} />
                          )}
                        </div>

                        {/* Space Info */}
                        <div className="flex-1 min-w-0">
                          <h3 
                            className={`
                              font-medium mb-1 truncate
                              ${isSelected ? 'text-primary-900' : 'text-surface-900'}
                            `}
                          >
                            {space.title}
                          </h3>
                          <p className="text-sm text-surface-600">
                            {isDirect ? 'Direct Message' : 'Group Space'}
                          </p>
                        </div>
                      </div>

                      {/* Selection Indicator */}
                      {isSelected && (
                        <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 ml-3" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentStep(0)}
            className="btn btn-secondary flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            onClick={handleContinue}
            disabled={!selectedSpace}
            className="btn btn-primary flex items-center space-x-2"
          >
            <span>Continue to Card Builder</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

