import { useState } from 'react';
import Navigation from './components/Navigation.jsx';

import S01 from './screens/S01_CompactWidget.jsx';
import S02 from './screens/S02_ExpandedWidget.jsx';
import S03 from './screens/S03_VoiceCapture.jsx';
import S04 from './screens/S04_ImageCapture.jsx';
import S05 from './screens/S05_IntentQueue.jsx';
import S06 from './screens/S06_ReminderNudges.jsx';
import S07 from './screens/S07_PriceLockWidget.jsx';
import S08 from './screens/S08_CartPage.jsx';
import S09 from './screens/S09_PriceLockConfirm.jsx';
import S10 from './screens/S10_PriceDrop.jsx';
import S11 from './screens/S11_IntentFallback.jsx';
import S12 from './screens/S12_PriceLockFallback.jsx';
import S13 from './screens/S13_ServiceRecovery.jsx';
import S14 from './screens/S14_KPIDashboard.jsx';

const SCREENS = { 1: S01, 2: S02, 3: S03, 4: S04, 5: S05, 6: S06, 7: S07, 8: S08, 9: S09, 10: S10, 11: S11, 12: S12, 13: S13, 14: S14 };

const GROUP_COLORS = {
  'Widget Layer': 'bg-green-100 text-green-800',
  'Cart Layer': 'bg-blue-100 text-blue-800',
  'Resilience Layer': 'bg-amber-100 text-amber-800',
  'Analytics': 'bg-purple-100 text-purple-800',
};

const SCREEN_META = [
  { id: 1, group: 'Widget Layer' },
  { id: 2, group: 'Widget Layer' },
  { id: 3, group: 'Widget Layer' },
  { id: 4, group: 'Widget Layer' },
  { id: 5, group: 'Widget Layer' },
  { id: 6, group: 'Widget Layer' },
  { id: 7, group: 'Widget Layer' },
  { id: 8, group: 'Cart Layer' },
  { id: 9, group: 'Cart Layer' },
  { id: 10, group: 'Cart Layer' },
  { id: 11, group: 'Resilience Layer' },
  { id: 12, group: 'Resilience Layer' },
  { id: 13, group: 'Resilience Layer' },
  { id: 14, group: 'Analytics' },
];

function App() {
  const [activeScreen, setActiveScreen] = useState(1);
  const Screen = SCREENS[activeScreen];
  const meta = SCREEN_META.find(m => m.id === activeScreen);

  const prev = () => setActiveScreen(s => Math.max(1, s - 1));
  const next = () => setActiveScreen(s => Math.min(14, s + 1));

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar navigation */}
      <Navigation current={activeScreen} onChange={setActiveScreen} />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${GROUP_COLORS[meta?.group] || 'bg-gray-100 text-gray-700'}`}>
              {meta?.group}
            </span>
            <span className="text-sm text-gray-400">Screen {activeScreen} / 14</span>
          </div>

          {/* Prev/Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              disabled={activeScreen === 1}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed font-medium"
            >
              ← Prev
            </button>
            <div className="flex gap-1">
              {Array.from({ length: 14 }, (_, i) => i + 1).map(n => (
                <button
                  key={n}
                  onClick={() => setActiveScreen(n)}
                  className={`w-5 h-5 rounded-full text-xs font-bold transition-colors ${
                    n === activeScreen
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <button
              onClick={next}
              disabled={activeScreen === 14}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed font-medium"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Screen content */}
        <div className="flex-1 overflow-y-auto p-6">
          <Screen />
        </div>
      </div>
    </div>
  );
}

export default App;
