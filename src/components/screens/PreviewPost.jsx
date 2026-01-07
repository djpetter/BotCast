import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Send, CheckCircle, AlertCircle, Users, RefreshCw, Trash2 } from 'lucide-react';
import LivePreview from '../builder/LivePreview';
import { generateAdaptiveCard } from '../../utils/cardGenerator';

export default function PreviewPost() {
  const { selectedSpace, loading, postCard, deleteMessage, setCurrentStep, cardData, botConnected } = useApp();
  const [postStatus, setPostStatus] = useState(null); // null | 'success' | 'error' | 'deleted'
  const [postError, setPostError] = useState('');
  const [postedMessageId, setPostedMessageId] = useState(null);
  const [deleteStatus, setDeleteStatus] = useState(null); // null | 'deleting' | 'deleted' | 'error'

  const handlePost = async () => {
    setPostStatus(null);
    setPostError('');
    setDeleteStatus(null);
    setPostedMessageId(null);

    // Generate Adaptive Card JSON from cardData
    const adaptiveCard = generateAdaptiveCard(cardData);

    const result = await postCard(adaptiveCard);

    if (result.success) {
      setPostStatus('success');
      setPostedMessageId(result.data.id); // Store message ID for deletion
    } else {
      setPostStatus('error');
      setPostError(result.error || 'Failed to post card');
    }
  };

  const handleDelete = async () => {
    if (!postedMessageId) return;

    setDeleteStatus('deleting');
    
    const result = await deleteMessage(postedMessageId);

    if (result.success) {
      setDeleteStatus('deleted');
      setPostStatus('deleted');
      // Clear message ID after successful deletion
      setPostedMessageId(null);
    } else {
      setDeleteStatus('error');
      setPostError(result.error || 'Failed to delete message');
    }
  };

  const handleCreateAnother = () => {
    setPostStatus(null);
    setPostError('');
    setDeleteStatus(null);
    setPostedMessageId(null);
    setCurrentStep(2);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-surface-900 mb-3">
          Preview & Post
        </h2>
        <p className="text-surface-600 text-lg">
          Review your card and post it to Webex
        </p>
      </div>

      <div className="space-y-6">
        {/* Prerequisites Warning */}
        {(!botConnected || !selectedSpace) && (
          <div className="card p-6 bg-yellow-50 border-yellow-200">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-yellow-900 mb-2">
                  Ready to post? Complete these steps first:
                </h4>
                <ul className="space-y-2 text-sm text-yellow-700">
                  {!botConnected && (
                    <li className="flex items-center space-x-2">
                      <span>❌</span>
                      <span>Connect your bot</span>
                      <button
                        onClick={() => setCurrentStep(0)}
                        className="ml-2 text-yellow-900 underline hover:no-underline"
                      >
                        Go to Bot Setup
                      </button>
                    </li>
                  )}
                  {!selectedSpace && (
                    <li className="flex items-center space-x-2">
                      <span>❌</span>
                      <span>Select a space</span>
                      {botConnected && (
                        <button
                          onClick={() => setCurrentStep(1)}
                          className="ml-2 text-yellow-900 underline hover:no-underline"
                        >
                          Go to Space Selection
                        </button>
                      )}
                    </li>
                  )}
                </ul>
                <p className="text-sm text-yellow-700 mt-3">
                  You can still design and preview your card without posting!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Selected Space Info */}
        {selectedSpace && (
          <div className="card p-6">
            <h3 className="text-sm font-medium text-surface-700 mb-3">
              Posting to
            </h3>
            <div className="flex items-center space-x-3 p-4 bg-surface-50 rounded-lg border border-surface-200">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-surface-900">{selectedSpace.title}</p>
                <p className="text-sm text-surface-600">
                  {selectedSpace.type === 'direct' ? 'Direct Message' : 'Group Space'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Preview */}
        <div>
          <h3 className="text-sm font-medium text-surface-700 mb-3">
            Card Preview
          </h3>
          <LivePreview />
        </div>

        {/* Post Status Messages */}
        {postStatus === 'success' && deleteStatus !== 'deleted' && (
          <div className="card p-6 bg-green-50 border-green-200 animate-slide-up">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-green-900 mb-1">
                  Card Posted Successfully!
                </h4>
                <p className="text-green-700">
                  Your Adaptive Card has been posted to {selectedSpace?.title}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Delete Success Message */}
        {deleteStatus === 'deleted' && (
          <div className="card p-6 bg-blue-50 border-blue-200 animate-slide-up">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-blue-900 mb-1">
                  Message Deleted Successfully!
                </h4>
                <p className="text-blue-700">
                  The card has been removed from {selectedSpace?.title}
                </p>
              </div>
            </div>
          </div>
        )}

        {postStatus === 'error' && (
          <div className="card p-6 bg-red-50 border-red-200 animate-slide-up">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-red-900 mb-1">
                  Failed to Post Card
                </h4>
                <p className="text-red-700">
                  {postError}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentStep(2)}
            className="btn btn-secondary flex items-center space-x-2"
            disabled={loading}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Editor</span>
          </button>

          <div className="flex items-center space-x-3">
            {(postStatus === 'success' || deleteStatus === 'deleted') && (
              <button
                onClick={handleCreateAnother}
                className="btn btn-secondary flex items-center space-x-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Create Another</span>
              </button>
            )}

            {postStatus === 'success' && deleteStatus !== 'deleted' && postedMessageId && (
              <button
                onClick={handleDelete}
                disabled={deleteStatus === 'deleting'}
                className="btn btn-secondary text-red-600 hover:text-red-700 hover:bg-red-50 flex items-center space-x-2"
              >
                {deleteStatus === 'deleting' ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Message</span>
                  </>
                )}
              </button>
            )}
            
            <button
              onClick={handlePost}
              disabled={loading || postStatus === 'success' || !botConnected || !selectedSpace}
              className="btn btn-primary flex items-center space-x-2"
              title={!botConnected || !selectedSpace ? 'Complete bot setup and space selection first' : ''}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Posting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Post Adaptive Card</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

