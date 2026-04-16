import React, { useState } from 'react';
import {
  Badge, AITag, ConfidenceBadge, PriceLockBadge, Card, Button, ScreenContainer
} from '../components/shared.jsx';

const EXAMPLES = [
  {
    raw: 'Add milk',
    normalized: '2% Fat Milk (Half Gallon)',
    category: 'Dairy',
    sku: 'DAIRY-MILK-HG',
    confidence: 'High',
    confidenceScore: 0.97,
    tags: ['Frequently reordered', 'Usually Sundays'],
  },
  {
    raw: 'Need snacks for kids',
    normalized: 'Granola Bars 6pk · Fruit Snacks · Crackers',
    category: 'Snacks',
    sku: 'SNACK-MIX',
    confidence: 'Medium',
    confidenceScore: 0.74,
    tags: ['AI Suggested', 'School week pattern'],
    multi: true,
  },
  {
    raw: 'Buy detergent next week',
    normalized: 'Tide Liquid 96oz',
    category: 'Household',
    sku: 'HH-DET-096',
    confidence: 'High',
    confidenceScore: 0.93,
    tags: ['Reminder scheduled → Apr 23'],
    reminder: true,
  },
];

export default function ExpandedWidget() {
  const [activeTab, setActiveTab] = useState('text');
  const [inputVal, setInputVal] = useState('');
  const [parsed, setParsed] = useState(null);
  const [queue, setQueue] = useState([EXAMPLES[0]]);
  const [analyzing, setAnalyzing] = useState(false);

  const handleParse = () => {
    if (!inputVal.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      const match = EXAMPLES.find(e =>
        inputVal.toLowerCase().includes(e.raw.toLowerCase().split(' ')[1] || e.raw.toLowerCase())
      ) || {
        raw: inputVal,
        normalized: inputVal.charAt(0).toUpperCase() + inputVal.slice(1),
        category: 'General',
        sku: 'GEN-001',
        confidence: 'Medium',
        confidenceScore: 0.78,
        tags: ['AI Suggested'],
      };
      setParsed(match);
      setAnalyzing(false);
    }, 900);
  };

  const addToQueue = () => {
    if (parsed && !queue.find(q => q.raw === parsed.raw)) {
      setQueue(prev => [...prev, parsed]);
    }
    setParsed(null);
    setInputVal('');
  };

  const tabs = [
    { id: 'text', label: '⌨️ Text', icon: '⌨️' },
    { id: 'voice', label: '🎤 Voice', icon: '🎤' },
    { id: 'image', label: '📷 Image', icon: '📷' },
  ];

  return (
    <ScreenContainer
      title="Screen 2: Expanded Widget"
      subtitle="Full widget panel — text, voice, image capture with AI intent parsing"
      badge={{ label: 'Widget Layer', color: 'green' }}
    >
      <div className="flex flex-wrap gap-6 items-start">

        {/* Main widget panel */}
        <div className="flex-1 min-w-80 max-w-md">
          <Card className="overflow-hidden">
            {/* Widget header */}
            <div className="bg-green-600 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">🛍️</span>
                <span className="text-white font-bold text-sm">Smart Intent</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge color="green" size="xs">
                  {queue.length} in queue
                </Badge>
                <button className="text-white/70 hover:text-white text-xs">✕</button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100 bg-gray-50">
              {tabs.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex-1 py-2 text-xs font-semibold transition-colors ${
                    activeTab === t.id
                      ? 'text-green-700 border-b-2 border-green-600 bg-white'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-4">
              {activeTab === 'text' && (
                <div className="flex flex-col gap-3">
                  <div className="flex gap-2">
                    <input
                      className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                      placeholder='e.g. "Add milk" or "Snacks for kids"'
                      value={inputVal}
                      onChange={e => setInputVal(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleParse()}
                    />
                    <Button onClick={handleParse} variant="primary" size="sm" disabled={analyzing}>
                      {analyzing ? '...' : '→'}
                    </Button>
                  </div>

                  {/* Example suggestions */}
                  <div className="flex flex-wrap gap-1">
                    {['Add milk', 'Need snacks for kids', 'Buy detergent next week'].map(s => (
                      <button
                        key={s}
                        onClick={() => setInputVal(s)}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full hover:bg-green-50 hover:text-green-700 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  {/* AI parsing result */}
                  {analyzing && (
                    <div className="bg-green-50 rounded-xl p-3 text-center">
                      <div className="flex items-center justify-center gap-2 text-green-600 text-sm">
                        <span className="animate-spin">✦</span> Analyzing with AI...
                      </div>
                    </div>
                  )}

                  {parsed && !analyzing && (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-3 animate-slide-in">
                      <div className="flex items-center gap-1 mb-2">
                        <AITag label="AI Parsed" />
                        <ConfidenceBadge level={parsed.confidence} />
                      </div>
                      <div className="space-y-1 mb-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Input</span>
                          <span className="font-medium text-gray-700 italic">"{parsed.raw}"</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Normalized</span>
                          <span className="font-semibold text-green-800">{parsed.normalized}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Category</span>
                          <span className="font-medium text-gray-600">{parsed.category}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">SKU</span>
                          <span className="font-mono text-gray-500">{parsed.sku}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Confidence</span>
                          <span className="font-semibold text-green-700">{(parsed.confidenceScore * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {parsed.tags.map(t => <AITag key={t} label={t} />)}
                        {parsed.reminder && <Badge color="blue" size="xs">📅 Reminder set</Badge>}
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={addToQueue} variant="primary" size="sm" className="flex-1">
                          ✓ Add to Queue
                        </Button>
                        <Button onClick={() => setParsed(null)} variant="ghost" size="sm">Edit</Button>
                        <Button onClick={() => setParsed(null)} variant="ghost" size="sm">✕</Button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'voice' && (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-green-200">
                    <span className="text-3xl">🎤</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-700 mb-1">Tap to speak</p>
                  <p className="text-xs text-gray-400">Try: "Add bread and milk"</p>
                  <Button variant="primary" size="sm" className="mt-4">Start Recording</Button>
                </div>
              )}

              {activeTab === 'image' && (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-green-200">
                    <span className="text-3xl">📷</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-700 mb-1">Upload or take photo</p>
                  <p className="text-xs text-gray-400">Grocery list, cereal box, pantry shelf</p>
                  <Button variant="primary" size="sm" className="mt-4">Choose Image</Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Intent queue preview */}
        <div className="flex-1 min-w-80 max-w-sm">
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-800">Intent Queue Preview</h3>
              <Badge color="green">{queue.length} items</Badge>
            </div>
            <div className="space-y-2">
              {queue.map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-2 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-lg">{item.category === 'Dairy' ? '🥛' : item.category === 'Snacks' ? '🍫' : '🧴'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">{item.normalized}</p>
                    <p className="text-xs text-gray-400 italic truncate">"{item.raw}"</p>
                    <div className="flex gap-1 flex-wrap mt-1">
                      <ConfidenceBadge level={item.confidence} />
                      {item.tags.slice(0, 1).map(t => <AITag key={t} label={t} />)}
                    </div>
                  </div>
                  <button className="text-xs text-green-600 font-semibold hover:underline shrink-0">Move to Cart</button>
                </div>
              ))}
            </div>
            <Button variant="primary" size="sm" className="w-full mt-3">Move All to Cart →</Button>
          </Card>

          {/* AI behaviors legend */}
          <Card className="p-4 mt-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">AI Behaviors Demonstrated</h3>
            <div className="space-y-1.5">
              {[
                { icon: '✏️', label: 'Typo correction & normalization' },
                { icon: '🏷️', label: 'Entity extraction & SKU mapping' },
                { icon: '📊', label: 'Confidence scoring' },
                { icon: '📅', label: 'Reminder detection from text' },
                { icon: '🏠', label: 'Household pattern matching' },
                { icon: '🛒', label: 'Category & product suggestions' },
              ].map(b => (
                <div key={b.label} className="flex items-center gap-2">
                  <span className="text-sm">{b.icon}</span>
                  <span className="text-xs text-gray-600">{b.label}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
