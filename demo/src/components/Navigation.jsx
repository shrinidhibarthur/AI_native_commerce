import React from 'react';

const screens = [
  { id: 1, label: 'Compact Widget', icon: '📱', group: 'Widget Layer' },
  { id: 2, label: 'Expanded Widget', icon: '🔍', group: 'Widget Layer' },
  { id: 3, label: 'Voice Capture', icon: '🎤', group: 'Widget Layer' },
  { id: 4, label: 'Image Capture', icon: '📷', group: 'Widget Layer' },
  { id: 5, label: 'Intent Queue', icon: '📋', group: 'Widget Layer' },
  { id: 6, label: 'Reminder Nudges', icon: '🔔', group: 'Widget Layer' },
  { id: 7, label: 'Price Lock Widget', icon: '🔒', group: 'Widget Layer' },
  { id: 8, label: 'Cart Page', icon: '🛒', group: 'Cart Layer' },
  { id: 9, label: 'Price Lock Confirm', icon: '✅', group: 'Cart Layer' },
  { id: 10, label: 'Price Drop', icon: '📉', group: 'Cart Layer' },
  { id: 11, label: 'Intent Fallback', icon: '⚠️', group: 'Resilience Layer' },
  { id: 12, label: 'Price Lock Fallback', icon: '🚨', group: 'Resilience Layer' },
  { id: 13, label: 'Service Recovery', icon: '♻️', group: 'Resilience Layer' },
  { id: 14, label: 'KPI Dashboard', icon: '📊', group: 'Analytics' },
];

const groups = ['Widget Layer', 'Cart Layer', 'Resilience Layer', 'Analytics'];

const groupColors = {
  'Widget Layer': 'text-green-600',
  'Cart Layer': 'text-blue-600',
  'Resilience Layer': 'text-amber-600',
  'Analytics': 'text-purple-600',
};

export default function Navigation({ current, onChange }) {
  return (
    <div className="w-56 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0 overflow-y-auto">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100 bg-green-600">
        <div className="flex items-center gap-2">
          <span className="text-xl">🛍️</span>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Smart Intent</p>
            <p className="text-green-200 text-xs">+ Price Lock Demo</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 pt-3">
        {groups.map(group => (
          <div key={group} className="mb-3">
            <p className={`text-xs font-bold uppercase tracking-wider px-2 mb-1 ${groupColors[group]}`}>
              {group}
            </p>
            {screens.filter(s => s.group === group).map(screen => (
              <button
                key={screen.id}
                onClick={() => onChange(screen.id)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left text-sm transition-colors mb-0.5 ${
                  current === screen.id
                    ? 'bg-green-600 text-white font-semibold shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`}
              >
                <span className="text-base">{screen.icon}</span>
                <span className="text-xs leading-tight">{screen.label}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center">Resilient Fallbacks Demo</p>
        <p className="text-xs text-gray-300 text-center">v1.0 · 2025</p>
      </div>
    </div>
  );
}
