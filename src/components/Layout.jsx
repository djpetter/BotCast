import { useApp } from '../context/AppContext';
import Header from './Header';
import StepNavigation from './StepNavigation';
import BotSetup from './screens/BotSetup';
import SpaceSelector from './screens/SpaceSelector';
import CardBuilder from './screens/CardBuilder';
import PreviewPost from './screens/PreviewPost';

const steps = [
  { id: 0, title: 'Bot Setup', component: BotSetup },
  { id: 1, title: 'Space Selection', component: SpaceSelector },
  { id: 2, title: 'Card Builder', component: CardBuilder },
  { id: 3, title: 'Preview & Post', component: PreviewPost },
];

export default function Layout() {
  const { currentStep } = useApp();
  const CurrentScreen = steps[currentStep].component;

  return (
    <div className="min-h-screen bg-surface-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Step Navigation */}
        <div className="mb-12">
          <StepNavigation steps={steps} currentStep={currentStep} />
        </div>

        {/* Current Screen */}
        <div className="animate-fade-in">
          <CurrentScreen />
        </div>
      </div>
    </div>
  );
}

