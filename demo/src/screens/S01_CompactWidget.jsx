import React, { useState } from 'react';
import {
  Badge, AITag, PriceLockBadge, StatusBar, CountdownTimer,
  Card, Button, PhoneFrame, ScreenContainer
} from '../components/shared.jsx';

export default function CompactWidget() {
  const [inputText, setInputText] = useState('');
  const [added, setAdded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  const handleAdd = () => {
    if (inputText.trim()) { setAdded(true); setTimeout(() => { setAdded(false); setInputText(''); }, 1800); }
  };

  return (
    <ScreenContainer
      title="Screen 1: Compact Widget"
      subtitle="Lock-screen / home-screen widget — glanceable, fast interactions under 5 seconds"
      badge={{ label: 'Widget Layer', color: 'green' }}
    >
      <div className="flex flex-wrap gap-10 items-start">

        {/* State A – Normal */}
        <PhoneFrame title="Normal State" subtitle="Home screen widget">
          <div className="h-full bg-gradient-to-b from-green-50 to-white p-3 pt-8 flex flex-col gap-3">
            {/* Widget card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-3">
              {/* Header row */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">🛍️</span>
                  <span className="text-xs font-bold text-gray-800">Smart Intent</span>
                </div>
                <Badge color="green" size="xs">3 items waiting</Badge>
              </div>

              {/* Preview items */}
              <div className="flex gap-1 flex-wrap mb-2">
                {['🥛 Milk', '🥚 Eggs', '🥣 Cereal'].map(i => (
                  <span key={i} className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-100">{i}</span>
                ))}
              </div>

              {/* Quick Add */}
              <div className="flex gap-1.5 mb-2">
                <input
                  className="flex-1 text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-green-400 bg-gray-50"
                  placeholder="Quick add item..."
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAdd()}
                />
                <button onClick={handleAdd} className="p-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700">+</button>
                <button className="p-1.5 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200">🎤</button>
                <button className="p-1.5 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200">📷</button>
              </div>

              {added && (
                <div className="text-xs text-green-600 font-semibold text-center py-1 bg-green-50 rounded-lg mb-2 animate-slide-in">
                  ✓ Added to queue
                </div>
              )}

              {/* Price Lock summary */}
              <div className="bg-green-50 rounded-xl p-2 border border-green-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-green-800">🔒 1 price lock active</p>
                  <p className="text-xs text-green-600">Eggs — $5.49 locked · 36h left</p>
                </div>
                <AITag label="Protected" />
              </div>

              {/* CTAs */}
              <div className="flex gap-1.5 mt-2">
                <button className="flex-1 text-xs bg-gray-100 text-gray-700 py-1.5 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                  Open Queue
                </button>
                <button className="flex-1 text-xs bg-green-600 text-white py-1.5 rounded-xl font-semibold hover:bg-green-700 transition-colors">
                  Go to Cart 🛒
                </button>
              </div>
            </div>

            {/* Notification card */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-2.5 flex items-start gap-2">
              <span className="text-base">🔔</span>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-800">Usually buy milk on Sundays</p>
                <p className="text-xs text-gray-500">Add to queue?</p>
              </div>
              <button className="text-xs text-green-600 font-bold hover:underline">Add</button>
            </div>
          </div>
        </PhoneFrame>

        {/* State B – Fallback indicators */}
        <PhoneFrame title="Fallback Indicators" subtitle="AI/pricing service degraded">
          <div className="h-full bg-gradient-to-b from-amber-50 to-white p-3 pt-8 flex flex-col gap-3">
            <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">🛍️</span>
                  <span className="text-xs font-bold text-gray-800">Smart Intent</span>
                </div>
                <Badge color="amber" size="xs">3 items waiting</Badge>
              </div>

              {/* Status banners */}
              <div className="flex flex-col gap-1 mb-2">
                <StatusBar status="ai_down" />
                <StatusBar status="price_syncing" />
              </div>

              <div className="flex gap-1 flex-wrap mb-2">
                {['🥛 Milk', '🥚 Eggs', '🥣 Cereal'].map(i => (
                  <span key={i} className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-100">{i}</span>
                ))}
              </div>

              <div className="flex gap-1.5 mb-2">
                <input
                  className="flex-1 text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber-400 bg-gray-50"
                  placeholder="Quick add item..."
                />
                <button className="p-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700">+</button>
                <button className="p-1.5 bg-gray-100 text-gray-500 rounded-lg">🎤</button>
                <button className="p-1.5 bg-gray-100 text-gray-500 rounded-lg">📷</button>
              </div>

              {/* Price Lock degraded */}
              <div className="bg-amber-50 rounded-xl p-2 border border-amber-200 flex items-center gap-2">
                <span className="text-base">⚠️</span>
                <div>
                  <p className="text-xs font-semibold text-amber-800">Price lock status syncing</p>
                  <p className="text-xs text-amber-600">Showing last known state</p>
                </div>
              </div>

              <div className="flex gap-1.5 mt-2">
                <button className="flex-1 text-xs bg-gray-100 text-gray-700 py-1.5 rounded-xl font-semibold hover:bg-gray-200">Open Queue</button>
                <button className="flex-1 text-xs bg-green-600 text-white py-1.5 rounded-xl font-semibold hover:bg-green-700">Go to Cart 🛒</button>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-center">
              <p className="text-xs text-amber-700 font-semibold">Your list is safe — suggestions returning shortly</p>
            </div>
          </div>
        </PhoneFrame>

        {/* State C – Lock screen widget */}
        <PhoneFrame title="Lock Screen Widget" subtitle="Minimal glanceable view">
          <div className="h-full bg-gradient-to-b from-slate-800 to-slate-900 p-4 pt-8 flex flex-col gap-3">
            <div className="text-center mb-2">
              <p className="text-white text-3xl font-thin">9:41</p>
              <p className="text-slate-400 text-xs">Wednesday, April 16</p>
            </div>
            {/* Lock-screen widget */}
            <div className="bg-white/10 backdrop-blur rounded-2xl p-3 border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">🛍️</span>
                <span className="text-white/90 text-xs font-semibold">Smart Intent</span>
                <Badge color="green" size="xs">3 waiting</Badge>
              </div>
              <div className="flex gap-1 flex-wrap mb-2">
                {['Milk', 'Eggs', 'Cereal'].map(i => (
                  <span key={i} className="text-xs text-white/70 bg-white/10 px-2 py-0.5 rounded-full">{i}</span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60 text-xs">🔒 1 price lock active</span>
                <button className="text-xs bg-white/20 text-white px-2.5 py-1 rounded-lg font-semibold hover:bg-white/30">Open</button>
              </div>
            </div>
          </div>
        </PhoneFrame>

      </div>

      {/* Key features callout */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: '⚡', label: 'Under 5 seconds', desc: 'Full capture from widget tap' },
          { icon: '🔒', label: 'Price Lock visible', desc: 'Lock status shown on widget' },
          { icon: '📡', label: 'Always captures', desc: 'Input saved even if AI is down' },
          { icon: '🔔', label: 'Proactive nudges', desc: 'Habit-based reminders shown' },
        ].map(f => (
          <Card key={f.label} className="p-3 text-center">
            <div className="text-2xl mb-1">{f.icon}</div>
            <p className="text-xs font-bold text-gray-800">{f.label}</p>
            <p className="text-xs text-gray-500">{f.desc}</p>
          </Card>
        ))}
      </div>
    </ScreenContainer>
  );
}
