import React, { useState } from 'react';
import { Badge, AITag, ConfidenceBadge, Card, Button, ScreenContainer } from '../components/shared.jsx';

const SCENARIOS = {
  list: {
    label: '📝 Handwritten List',
    image: '📄',
    desc: 'Grocery list photo',
    items: [
      { raw: 'milk', normalized: 'Organic Whole Milk 1gal', confidence: 'High', score: 0.95, icon: '🥛', category: 'Dairy' },
      { raw: 'eggs', normalized: 'Free Range Eggs 12ct', confidence: 'High', score: 0.93, icon: '🥚', category: 'Dairy' },
      { raw: 'bread', normalized: 'Sourdough Bread Loaf', confidence: 'High', score: 0.91, icon: '🍞', category: 'Bakery' },
      { raw: 'butter', normalized: 'Unsalted Butter 1lb', confidence: 'Medium', score: 0.76, icon: '🧈', category: 'Dairy' },
      { raw: 'OJ', normalized: 'Orange Juice 52oz', confidence: 'Medium', score: 0.72, icon: '🍊', category: 'Beverages' },
    ],
  },
  box: {
    label: '📦 Empty Cereal Box',
    image: '🥣',
    desc: 'Product barcode / packaging',
    items: [
      { raw: 'Cheerios', normalized: 'Cheerios Family Size 18oz', confidence: 'High', score: 0.98, icon: '🥣', category: 'Cereal' },
    ],
  },
  pantry: {
    label: '🏠 Pantry Shelf',
    image: '🗃️',
    desc: 'Multiple items detected',
    items: [
      { raw: 'pasta', normalized: 'Barilla Spaghetti 16oz', confidence: 'High', score: 0.88, icon: '🍝', category: 'Pantry' },
      { raw: 'tomato sauce', normalized: "Rao's Marinara 24oz", confidence: 'High', score: 0.85, icon: '🍅', category: 'Pantry' },
      { raw: 'olive oil', normalized: 'Extra Virgin Olive Oil 750ml', confidence: 'Medium', score: 0.79, icon: '🫒', category: 'Pantry' },
      { raw: 'crackers', normalized: 'Ritz Crackers 13.7oz', confidence: 'Low', score: 0.61, icon: '🍘', category: 'Snacks' },
    ],
  },
};

const STEP = { IDLE: 'idle', UPLOADING: 'uploading', ANALYZING: 'analyzing', RESULTS: 'results', DONE: 'done' };

export default function ImageCapture() {
  const [scenarioKey, setScenarioKey] = useState('list');
  const [step, setStep] = useState(STEP.IDLE);
  const [selected, setSelected] = useState([]);
  const [showFallback, setShowFallback] = useState(false);

  const scenario = SCENARIOS[scenarioKey];

  const handleUpload = () => {
    setStep(STEP.UPLOADING);
    setTimeout(() => setStep(STEP.ANALYZING), 1000);
    setTimeout(() => setStep(showFallback ? STEP.IDLE : STEP.RESULTS), 2500);
    if (showFallback) setTimeout(() => setStep('fallback'), 2500);
  };

  const toggleSelect = (item) => {
    setSelected(prev =>
      prev.includes(item.raw) ? prev.filter(r => r !== item.raw) : [...prev, item.raw]
    );
  };

  const selectAll = () => setSelected(scenario.items.map(i => i.raw));
  const reset = () => { setStep(STEP.IDLE); setSelected([]); };

  return (
    <ScreenContainer
      title="Screen 4: Image Capture Widget"
      subtitle="Upload a photo — handwritten list, product packaging, pantry shelf"
      badge={{ label: 'Widget Layer', color: 'green' }}
    >
      <div className="flex flex-wrap gap-6 items-start">
        {/* Controls */}
        <div className="w-full flex flex-wrap gap-2 items-center">
          {Object.entries(SCENARIOS).map(([key, s]) => (
            <Button key={key} variant={scenarioKey === key ? 'primary' : 'secondary'} size="sm"
              onClick={() => { setScenarioKey(key); reset(); }}>
              {s.label}
            </Button>
          ))}
          <label className="flex items-center gap-2 text-sm text-gray-600 ml-auto">
            <input type="checkbox" checked={showFallback} onChange={e => { setShowFallback(e.target.checked); reset(); }}
              className="rounded" />
            Simulate AI failure
          </label>
        </div>

        {/* Camera panel */}
        <div className="flex-1 min-w-72 max-w-sm">
          <Card className="overflow-hidden">
            <div className="bg-green-600 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span>📷</span>
                <span className="text-white font-bold text-sm">Image Capture</span>
              </div>
              <Badge color="green" size="xs">Widget</Badge>
            </div>

            <div className="p-4">
              {step === STEP.IDLE && (
                <div>
                  <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center bg-gray-50 mb-4">
                    <div className="text-6xl mb-3">{scenario.image}</div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Upload image</p>
                    <p className="text-xs text-gray-400 mb-4">{scenario.desc}</p>
                    <Button onClick={handleUpload} variant="primary" size="sm">
                      📷 Capture / Upload
                    </Button>
                  </div>
                  <p className="text-xs text-gray-400 text-center">AI will detect items automatically</p>
                </div>
              )}

              {step === STEP.UPLOADING && (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3 animate-pulse">{scenario.image}</div>
                  <p className="text-sm font-semibold text-gray-700">Uploading image...</p>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-4">
                    <div className="bg-green-500 h-1.5 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                  </div>
                </div>
              )}

              {step === STEP.ANALYZING && (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3">{scenario.image}</div>
                  <div className="flex items-center justify-center gap-2 text-blue-600 text-sm mb-2">
                    <span className="animate-spin text-lg">✦</span> AI analyzing image...
                  </div>
                  <p className="text-xs text-gray-400">Detecting items, matching products</p>
                </div>
              )}

              {step === STEP.RESULTS && (
                <div className="animate-slide-in">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      <AITag label="AI detected" />
                      <span className="text-xs text-gray-500">{scenario.items.length} items</span>
                    </div>
                    <button onClick={selectAll} className="text-xs text-green-600 font-semibold hover:underline">
                      Select all
                    </button>
                  </div>
                  <div className="space-y-2 mb-3">
                    {scenario.items.map(item => (
                      <div
                        key={item.raw}
                        onClick={() => toggleSelect(item)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all ${
                          selected.includes(item.raw)
                            ? 'bg-green-50 border-green-300'
                            : 'bg-white border-gray-200 hover:border-green-200'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 ${
                          selected.includes(item.raw) ? 'bg-green-600 border-green-600' : 'border-gray-300'
                        }`}>
                          {selected.includes(item.raw) && <span className="text-white text-xs">✓</span>}
                        </div>
                        <span className="text-lg">{item.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-800 truncate">{item.normalized}</p>
                          <p className="text-xs text-gray-400 italic truncate">detected: "{item.raw}"</p>
                          <div className="flex gap-1 mt-0.5">
                            <ConfidenceBadge level={item.confidence} />
                            <span className="text-xs text-gray-400">{(item.score*100).toFixed(0)}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => { if (selected.length > 0) setStep(STEP.DONE); }}
                      variant="primary" size="sm" className="flex-1"
                      disabled={selected.length === 0}
                    >
                      Add {selected.length > 0 ? `(${selected.length})` : ''} to Queue →
                    </Button>
                    <Button onClick={reset} variant="ghost" size="sm">Redo</Button>
                  </div>
                </div>
              )}

              {step === 'fallback' && (
                <div className="animate-slide-in">
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span>⚠️</span>
                      <p className="text-xs font-bold text-amber-800">Image analysis unavailable</p>
                    </div>
                    <p className="text-xs text-amber-700">We couldn't analyze this image right now. Your upload is saved.</p>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-3 text-center">
                    <div className="text-3xl mb-1">{scenario.image}</div>
                    <p className="text-xs text-gray-500">Image saved for retry</p>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">Add item names manually:</p>
                  <div className="flex gap-2 mb-3">
                    <input className="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-green-400"
                      placeholder="Type item name..." />
                    <Button variant="primary" size="sm">+ Add</Button>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={reset} variant="secondary" size="sm" className="flex-1">Try again later</Button>
                    <Button onClick={() => { setShowFallback(false); reset(); }} variant="outline_green" size="sm" className="flex-1">Retry now</Button>
                  </div>
                </div>
              )}

              {step === STEP.DONE && (
                <div className="text-center py-8 animate-slide-in">
                  <div className="text-4xl mb-2">✅</div>
                  <p className="text-sm font-bold text-green-700">{selected.length} items added to queue!</p>
                  <Button onClick={reset} variant="secondary" size="sm" className="mt-4">Capture Another</Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Info panel */}
        <div className="flex-1 min-w-64 max-w-xs space-y-4">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Supported Image Types</h3>
            {Object.entries(SCENARIOS).map(([key, s]) => (
              <div key={key} className="flex items-center gap-2.5 mb-2">
                <span className="text-xl">{s.image}</span>
                <div>
                  <p className="text-xs font-semibold text-gray-700">{s.label}</p>
                  <p className="text-xs text-gray-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">AI Image Behaviors</h3>
            <div className="space-y-2">
              {[
                { icon: '🔍', label: 'Object & text detection' },
                { icon: '📊', label: 'Per-item confidence scoring' },
                { icon: '🛒', label: 'Product catalog matching' },
                { icon: '✏️', label: 'Handwriting recognition' },
                { icon: '📦', label: 'Barcode / packaging ID' },
                { icon: '✅', label: 'Confirm / Reject / Edit per item' },
              ].map(b => (
                <div key={b.label} className="flex items-center gap-2">
                  <span>{b.icon}</span>
                  <span className="text-xs text-gray-600">{b.label}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 border-amber-200 bg-amber-50">
            <h3 className="text-sm font-bold text-amber-800 mb-2">⚠ Image Fallback</h3>
            <ul className="space-y-1">
              {[
                'Upload saved even if analysis fails',
                'Customer prompted to add manually',
                'Auto-retry when service recovers',
                'No input is ever lost',
              ].map(t => (
                <li key={t} className="flex items-start gap-1.5">
                  <span className="text-amber-500 text-xs mt-0.5">•</span>
                  <span className="text-xs text-amber-700">{t}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
