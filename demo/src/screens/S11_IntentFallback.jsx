import React, { useState } from 'react';
import { Badge, FallbackTag, Card, Button, ScreenContainer } from '../components/shared.jsx';

const FALLBACK_TYPES = [
  {
    id: 'text',
    label: '⌨️ Text Fallback',
    icon: '⌨️',
    desc: 'AI parsing unavailable — basic keyword match used',
  },
  {
    id: 'voice',
    label: '🎤 Voice Fallback',
    icon: '🎤',
    desc: 'Transcription succeeded but intent parsing failed',
  },
  {
    id: 'image',
    label: '📷 Image Fallback',
    icon: '📷',
    desc: 'Image upload saved — recognition unavailable',
  },
  {
    id: 'queue',
    label: '📋 Queue Fallback',
    icon: '📋',
    desc: 'Queue items flagged for manual review',
  },
];

function TextFallback() {
  const [value, setValue] = useState('');
  const [saved, setSaved] = useState([]);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    if (!value.trim()) return;
    setSaving(true);
    setTimeout(() => {
      setSaved(prev => [...prev, { raw: value, status: 'saved_manually' }]);
      setValue('');
      setSaving(false);
    }, 600);
  };

  const POPULAR = ['Milk', 'Eggs', 'Bread', 'Butter', 'Cereal'];

  return (
    <div className="space-y-4">
      {/* Status banner */}
      <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 flex items-start gap-2">
        <span className="text-amber-500 text-lg">⚠️</span>
        <div>
          <p className="text-sm font-bold text-amber-800">AI intent matching temporarily unavailable</p>
          <p className="text-xs text-amber-700">Your items are still saved. Smart suggestions will return shortly.</p>
        </div>
      </div>

      {/* Input */}
      <div>
        <label className="text-xs font-semibold text-gray-600 mb-1 block">Add item manually</label>
        <div className="flex gap-2">
          <input
            className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            placeholder='Type "milk", "eggs"...'
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
          />
          <Button onClick={handleSave} variant="amber" size="sm" disabled={saving}>
            {saving ? '...' : 'Save'}
          </Button>
        </div>
      </div>

      {/* Popular items (keyword fallback) */}
      <div>
        <p className="text-xs font-semibold text-gray-500 mb-2">Popular items — select to add:</p>
        <div className="flex flex-wrap gap-2">
          {POPULAR.map(item => (
            <button
              key={item}
              onClick={() => setSaved(prev => [...prev, { raw: item, status: 'saved_manually' }])}
              className="text-xs bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-full hover:bg-green-50 hover:border-green-300 hover:text-green-700 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Saved items */}
      {saved.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-600 mb-2">Saved items:</p>
          <div className="space-y-1.5">
            {saved.map((s, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-amber-50 border border-amber-200 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="text-sm">🛒</span>
                  <span className="text-sm font-medium text-gray-700">{s.raw}</span>
                </div>
                <FallbackTag label="Saved manually" />
              </div>
            ))}
          </div>
          <p className="text-xs text-amber-600 mt-2">✓ Your item was saved. Smart suggestions will return shortly.</p>
        </div>
      )}
    </div>
  );
}

function VoiceFallback() {
  const [step, setStep] = useState('idle');
  const transcript = 'Add bread and milk';

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 flex items-start gap-2">
        <span className="text-lg">⚠️</span>
        <div>
          <p className="text-sm font-bold text-amber-800">Voice intent parsing failed</p>
          <p className="text-xs text-amber-700">Transcript saved. Confirm items manually below.</p>
        </div>
      </div>

      {step === 'idle' && (
        <div className="text-center py-4">
          <Button onClick={() => setStep('recorded')} variant="primary" size="md">Simulate Voice Input</Button>
        </div>
      )}

      {step === 'recorded' && (
        <div>
          <div className="bg-gray-100 rounded-xl p-3 mb-3">
            <p className="text-xs font-semibold text-gray-500 mb-1">Saved transcript:</p>
            <p className="text-sm italic text-gray-700">"{transcript}"</p>
            <FallbackTag label="Saved manually" />
          </div>
          <p className="text-xs font-semibold text-gray-600 mb-2">We found possible items — confirm manually:</p>
          <div className="space-y-2">
            {[
              { icon: '🍞', name: 'Sourdough Bread Loaf', raw: 'bread' },
              { icon: '🥛', name: 'Organic Whole Milk', raw: 'milk' },
            ].map(item => (
              <div key={item.raw} className="flex items-center gap-2.5 p-2.5 bg-white border border-amber-200 rounded-xl">
                <span className="text-xl">{item.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400">Keyword match: "{item.raw}"</p>
                  <FallbackTag label="Needs review" />
                </div>
                <div className="flex gap-1">
                  <Button variant="primary" size="xs">✓ Add</Button>
                  <Button variant="ghost" size="xs">✕</Button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-amber-600 mt-3">We're having trouble with full analysis right now, but your list is safe.</p>
        </div>
      )}
    </div>
  );
}

function ImageFallback() {
  const [uploaded, setUploaded] = useState(false);
  const [items, setItems] = useState([]);

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 flex items-start gap-2">
        <span className="text-lg">⚠️</span>
        <div>
          <p className="text-sm font-bold text-amber-800">Image recognition unavailable</p>
          <p className="text-xs text-amber-700">We couldn't analyze this image right now. Your upload is saved.</p>
        </div>
      </div>

      {!uploaded ? (
        <div className="border-2 border-dashed border-amber-200 rounded-2xl p-8 text-center">
          <div className="text-4xl mb-3">📷</div>
          <p className="text-sm font-semibold text-gray-700 mb-1">Upload image</p>
          <p className="text-xs text-amber-600 mb-3">AI analysis is currently unavailable — image will be saved for retry</p>
          <Button onClick={() => setUploaded(true)} variant="amber" size="sm">Upload Anyway</Button>
        </div>
      ) : (
        <div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-3 mb-3">
            <span className="text-2xl">📄</span>
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-700">grocery_list.jpg</p>
              <p className="text-xs text-amber-600">Saved for retry when service recovers</p>
            </div>
            <FallbackTag label="Saved manually" />
          </div>
          <p className="text-xs font-semibold text-gray-600 mb-2">Add item names manually:</p>
          <div className="flex gap-2 mb-3">
            <input className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400"
              placeholder="Type item name..."
              onKeyDown={e => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  setItems(prev => [...prev, e.target.value.trim()]);
                  e.target.value = '';
                }
              }}
            />
            <Button variant="amber" size="sm">+ Add</Button>
          </div>
          {items.map((it, i) => (
            <div key={i} className="flex items-center gap-2 p-2 bg-amber-50 border border-amber-200 rounded-xl mb-1.5">
              <span>🛒</span>
              <span className="flex-1 text-sm font-medium">{it}</span>
              <FallbackTag label="Needs review" />
            </div>
          ))}
          <div className="flex gap-2 mt-3">
            <Button variant="secondary" size="sm" className="flex-1">Retry analysis later</Button>
            <Button variant="amber" size="sm" className="flex-1">Retry now</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function QueueFallback() {
  const [items] = useState([
    { id: 1, raw: 'milk', icon: '🥛' },
    { id: 2, raw: 'eggs', icon: '🥚' },
    { id: 3, raw: 'snacks for kids', icon: '🍫' },
  ]);

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 flex items-start gap-2">
        <span className="text-lg">⚠️</span>
        <div>
          <p className="text-sm font-bold text-amber-800">Queue in manual review mode</p>
          <p className="text-xs text-amber-700">AI enrichment is temporarily paused. Items saved as-is — please confirm.</p>
        </div>
      </div>
      <div className="space-y-2">
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-2.5 p-3 bg-amber-50 border border-amber-200 rounded-xl">
            <span className="text-xl">{item.icon}</span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800">{item.raw}</p>
              <FallbackTag label="Needs review" />
            </div>
            <div className="flex gap-1">
              <Button variant="primary" size="xs">✓ Confirm</Button>
              <Button variant="secondary" size="xs">Edit</Button>
              <Button variant="ghost" size="xs">✕</Button>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
        <p className="text-xs text-blue-700">
          You can still continue by selecting items manually. Proactive nudges will resume when AI recovers.
        </p>
      </div>
    </div>
  );
}

const PANELS = { text: TextFallback, voice: VoiceFallback, image: ImageFallback, queue: QueueFallback };

export default function IntentFallback() {
  const [active, setActive] = useState('text');
  const Panel = PANELS[active];

  return (
    <ScreenContainer
      title="Screen 11: Intent Layer Fallback"
      subtitle="When AI inference is unavailable — graceful degradation, no input is lost"
      badge={{ label: 'Resilience Layer', color: 'amber' }}
    >
      {/* System-level outage banner */}
      <div className="bg-amber-50 border-l-4 border-amber-500 rounded-xl p-4 mb-6 flex items-start gap-3">
        <span className="text-2xl">⚠️</span>
        <div>
          <p className="text-base font-bold text-amber-800">Intent AI Layer — Service Degraded</p>
          <p className="text-sm text-amber-700">Timeout / inference failure detected. Falling back to rules-based and manual capture mode.</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            <Badge color="amber">AI suggestions paused</Badge>
            <Badge color="amber">Keyword match active</Badge>
            <Badge color="green">Input capture: operational</Badge>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-6 items-start">
        {/* Fallback type tabs */}
        <div className="w-full flex gap-2 flex-wrap">
          {FALLBACK_TYPES.map(f => (
            <Button
              key={f.id}
              variant={active === f.id ? 'amber' : 'secondary'}
              size="sm"
              onClick={() => setActive(f.id)}
            >
              {f.label}
            </Button>
          ))}
        </div>

        {/* Active fallback panel */}
        <div className="flex-1 min-w-80 max-w-lg">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">{FALLBACK_TYPES.find(f => f.id === active)?.icon}</span>
              <div>
                <h3 className="text-sm font-bold text-gray-800">{FALLBACK_TYPES.find(f => f.id === active)?.label}</h3>
                <p className="text-xs text-gray-500">{FALLBACK_TYPES.find(f => f.id === active)?.desc}</p>
              </div>
            </div>
            <Panel />
          </Card>
        </div>

        {/* Resilience rules */}
        <div className="flex-1 min-w-60 max-w-xs space-y-4">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Fallback Design Principles</h3>
            <div className="space-y-2.5">
              {[
                { icon: '💾', rule: 'Always persist input first', detail: 'Before AI, before anything' },
                { icon: '🔒', rule: 'Never block item capture', detail: 'UI always accepts input' },
                { icon: '📣', rule: 'Clear system status', detail: 'User always knows what\'s happening' },
                { icon: '📋', rule: 'Rules-based fallback', detail: 'Keyword match + popular items' },
                { icon: '🤝', rule: 'Preserve trust', detail: 'Transparent, honest messaging' },
                { icon: '🔄', rule: 'Allow retry', detail: 'Items queued for AI retry' },
              ].map(r => (
                <div key={r.rule} className="flex items-start gap-2">
                  <span className="text-sm">{r.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">{r.rule}</p>
                    <p className="text-xs text-gray-400">{r.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Fallback Messages</h3>
            <div className="space-y-2">
              {[
                '"Your item was saved. Smart suggestions will return shortly."',
                '"We\'re having trouble analyzing this, but your list is safe."',
                '"You can still continue by selecting items manually."',
                '"Advanced matching is temporarily unavailable."',
              ].map(msg => (
                <div key={msg} className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs text-amber-800 italic">
                  {msg}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 border-red-200 bg-red-50">
            <h3 className="text-xs font-bold text-red-700 mb-2">🚫 What we never do</h3>
            <div className="space-y-1">
              {[
                'Block the Add button',
                'Show a generic error page',
                'Lose user input silently',
                'Show AI labels without AI',
              ].map(t => (
                <div key={t} className="flex items-center gap-1.5">
                  <span className="text-red-500 text-xs">✕</span>
                  <span className="text-xs text-red-700">{t}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
