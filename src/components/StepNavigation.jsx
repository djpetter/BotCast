import { useApp } from '../context/AppContext';
import { Check } from 'lucide-react';

export default function StepNavigation({ steps, currentStep }) {
  const { setCurrentStep, botConnected, selectedSpace } = useApp();

  const canNavigateToStep = (stepId) => {
    if (stepId === 0) return true;
    if (stepId === 1) return botConnected;
    if (stepId === 2) return botConnected && selectedSpace;
    if (stepId === 3) return botConnected && selectedSpace;
    return false;
  };

  const isStepCompleted = (stepId) => {
    if (stepId === 0) return botConnected;
    if (stepId === 1) return selectedSpace !== null;
    return false;
  };

  return (
    <nav aria-label="Progress" className="card p-6">
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCurrent = currentStep === step.id;
          const isCompleted = isStepCompleted(step.id);
          const canNavigate = canNavigateToStep(step.id);
          const isLast = index === steps.length - 1;

          return (
            <li key={step.id} className={`flex items-center ${!isLast ? 'flex-1' : ''}`}>
              <button
                onClick={() => canNavigate && setCurrentStep(step.id)}
                disabled={!canNavigate}
                className={`
                  group flex items-center focus-ring rounded-lg transition-all
                  ${canNavigate ? 'cursor-pointer' : 'cursor-not-allowed'}
                `}
                aria-current={isCurrent ? 'step' : undefined}
              >
                {/* Step Circle */}
                <div className="flex items-center">
                  <div
                    className={`
                      relative flex items-center justify-center w-10 h-10 rounded-full transition-all
                      ${isCurrent ? 'bg-primary-600 shadow-soft ring-4 ring-primary-100' : ''}
                      ${isCompleted && !isCurrent ? 'bg-primary-600' : ''}
                      ${!isCurrent && !isCompleted && canNavigate ? 'bg-surface-100 group-hover:bg-surface-200' : ''}
                      ${!canNavigate ? 'bg-surface-100' : ''}
                    `}
                  >
                    {isCompleted && !isCurrent ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <span
                        className={`
                          text-sm font-semibold transition-colors
                          ${isCurrent ? 'text-white' : ''}
                          ${isCompleted && !isCurrent ? 'text-white' : ''}
                          ${!isCurrent && !isCompleted && canNavigate ? 'text-surface-600 group-hover:text-surface-900' : ''}
                          ${!canNavigate ? 'text-surface-400' : ''}
                        `}
                      >
                        {step.id + 1}
                      </span>
                    )}
                  </div>

                  {/* Step Label */}
                  <div className="ml-3 min-w-0">
                    <p
                      className={`
                        text-sm font-medium transition-colors text-left
                        ${isCurrent ? 'text-primary-600' : ''}
                        ${isCompleted && !isCurrent ? 'text-surface-900' : ''}
                        ${!isCurrent && !isCompleted && canNavigate ? 'text-surface-600 group-hover:text-surface-900' : ''}
                        ${!canNavigate ? 'text-surface-400' : ''}
                      `}
                    >
                      {step.title}
                    </p>
                  </div>
                </div>
              </button>

              {/* Connector Line */}
              {!isLast && (
                <div
                  className={`
                    flex-1 h-0.5 mx-4 transition-colors
                    ${isCompleted ? 'bg-primary-600' : 'bg-surface-200'}
                  `}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

