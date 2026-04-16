import React, { useState } from 'react';
import { Badge, AITag, ConfidenceBadge, Card, Button, ScreenContainer } from '../components/shared.jsx';

const VOICE_SCENARIOS = [
  {
    id: 'a',
    prompt: '"Add bread and milk"',
    transcript: 'Add bread and milk',
    entities: [
      { raw: 'bread', normalized: 'Sourdough Bread Loaf', confidence: 'High', score: 0.95, icon: '🍞', sku: 'BKRY-SD-001', category: 'Bakery' },
      { raw: 'milk', normalized: 'Organic Whole Milk 1gal', confidence: 'High', score: 0.97, icon: '🥛', sku: 'DAIRY-ORG-001', category: 'Dairy' },
    ],
    reminder: null,
  },
  {
    id: 'b',
    prompt: '"Remind me to buy cereal tomorrow"',
    transcript: 'Remind me to buy cereal tomorrow',
    entities: [
      { raw: 'cereal', normalized: 'Cheerios Family Size', confidence: 'High', score: 0.91, icon: '🥣', sku: 'CEREAL-CH-001', category: 'Cereal' },
    ],
    reminder: { timing: 'Tomorrow — Apr 17, morning', type: 'scheduled', label: 'Reminder detected' },
  },
];

const STEP = { IDLE: 'idle', RECORDING: 'recording', TRANSCRIBING: 'transcribing', PARSED: 'parsed', CONFIRMED: 'confirmed' };

export default function VoiceCapture() {
  const [scenario, setScenario] = useState(VOICE_SCENARIOS[0]);
  const [step, setStep] = useState(STEP.IDLE);
  const [confirmed, setConfirmed] = useState([]);
  const [showFallback, setShowFallback] = useState(false);

  const startRecording = () => {
    setStep(STEP.RECORDING);
    setTimeout(() => setStep(STEP.TRANSCRIBING), 1800);
    setTimeout(() => setStep(showFallback ? STEP.IDLE : STEP.PARSED), 3200);
  };

  const confirmItem = (entity) => {
    setConfirmed(prev => [...prev, entity.raw]);
  };

  const confirmAll = () => {
    setConfirmed(scenario.entities.map(e => e.raw));
    setTimeout(() => setStep(STEP.CONFIRMED), 300);
  };

  const reset = () => { setStep(STEP.IDLE); setConfirmed([]); };

  return (
    <ScreenContainer
      title="Screen 3: Voice Capture Widget"
      subtitle="Simulated voice input — transcript, entity parsing, confirmation flow"
      badge={{ label: 'Widget Layer', color: 'green' }}
    >
      <div className="flex flex-wrap gap-6 items-start">

        {/* Controls */}
        <div className="w-full flex flex-wrap gap-3 items-center mb-2">
          <div className="flex gap-2">
            {VOICE_SCENARIOS.map(s => (
              <Button key={s.id} variant={scenario.id === s.id ? 'primary' : 'secondary'} size="sm"
                onClick={() => { setScenario(s); reset(); }}>
                {s.prompt}
              </Button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-600 ml-auto">
            <input type="checkbox" checked={showFallback} onChange={e => { setShowFallback(e.target.checked); reset(); }}
              className="rounded" />
            Simulate AI failure
          </label>
        </div>

        {/* Widget voice panel */}
        <div className="flex-1 min-w-72 max-w-sm">
          <Card className="overflow-hidden">
            <div className="bg-green-600 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">🎤</span>
                <span className="text-white font-bold text-sm">Voice Capture</span>
              </div>
              <Badge color="green" size="xs">Widget</Badge>
            </div>

            <div className="p-4 flex flex-col gap-4">
              {/* Recording button */}
              {step === STEP.IDLE && (
                <div className="text-center py-4">
                  <button
                    onClick={startRecording}
                    className="w-20 h-20 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg transition-all hover:scale-105 active:scale-95"
                  >
                    <span className="text-4xl text-white">🎤</span>
                  </button>
                  <p className="text-sm font-semibold text-gray-700">Tap to speak</p>
                  <p className="text-xs text-gray-400 mt-1">{scenario.prompt}</p>
                </div>
              )}

              {step === STEP.RECORDING && (
                <div className="text-center py-4">
                  <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg pulse-dot">
                    <span className="text-4xl">🎤</span>
                  </div>
                  <div className="flex justify-center gap-1 mb-2">
                    {[3,5,4,6,3,5,4,3,5].map((h, i) => (
                      <div key={i} className="w-1 bg-red-400 rounded-full animate-pulse" style={{ height: `${h*4}px` }}></div>
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-red-600">Recording...</p>
                  <p className="text-xs text-gray-400 italic mt-1">{scenario.transcript}</p>
                </div>
              )}

              {step === STEP.TRANSCRIBING && (
                <div className="text-center py-4">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-3xl animate-spin">✦</span>
                  </div>
                  <p className="text-sm font-semibold text-blue-700">{showFallback ? 'Transcribing...' : 'AI analyzing...'}</p>
                  <div className="mt-2 bg-gray-100 rounded-lg p-2">
                    <p className="text-xs text-gray-600 italic">"{scenario.transcript}"</p>
                  </div>
                </div>
              )}

              {step === STEP.PARSED && !showFallback && (
                <div className="animate-slide-in">
                  {/* Transcript */}
                  <div className="bg-gray-100 rounded-xl p-2.5 mb-3 flex items-center gap-2">
                    <span className="text-sm">💬</span>
                    <p className="text-xs text-gray-700 italic flex-1">"{scenario.transcript}"</p>
                    <AITag label="Transcribed" />
                  </div>

                  {/* Reminder if detected */}
                  {scenario.reminder && (
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-2.5 mb-3 flex items-center gap-2">
                      <span className="text-sm">📅</span>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-blue-800">{scenario.reminder.label}</p>
                        <p className="text-xs text-blue-600">{scenario.reminder.timing}</p>
                      </div>
                      <Badge color="blue" size="xs">Scheduled</Badge>
                    </div>
                  )}

                  {/* Entities */}
                  <p className="text-xs font-bold text-gray-600 mb-2">Detected items:</p>
                  <div className="space-y-2 mb-3">
                    {scenario.entities.map(entity => (
                      <div key={entity.raw} className={`border rounded-xl p-2.5 flex items-center gap-2.5 transition-colors ${
                        confirmed.includes(entity.raw) ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
                      }`}>
                        <span className="text-xl">{entity.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-800 truncate">{entity.normalized}</p>
                          <p className="text-xs text-gray-400">{entity.category} · {entity.sku}</p>
                          <div className="flex gap-1 mt-1">
                            <ConfidenceBadge level={entity.confidence} />
                            <span className="text-xs text-green-600 font-mono">{(entity.score*100).toFixed(0)}%</span>
                          </div>
                        </div>
                        <button
                          onClick={() => confirmItem(entity)}
                          className={`text-xs px-2 py-1 rounded-lg font-semibold transition-colors ${
                            confirmed.includes(entity.raw)
                              ? 'bg-green-600 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-700'
                          }`}
                        >{confirmed.includes(entity.raw) ? '✓' : 'Add'}</button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={confirmAll} variant="primary" size="sm" className="flex-1">Add All to Queue</Button>
                    <Button onClick={reset} variant="ghost" size="sm">✕ Dismiss</Button>
                  </div>
                </div>
              )}

              {step === STEP.PARSED && showFallback && (
                <div className="animate-slide-in">
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span>⚠️</span>
                      <p className="text-xs font-bold text-amber-800">AI parsing unavailable</p>
                    </div>
                    <p className="text-xs text-amber-700">Transcript saved as raw note. Select items manually.</p>
                  </div>
                  <div className="bg-gray-100 rounded-xl p-2.5 mb-3">
                    <p className="text-xs text-gray-600 font-semibold mb-1">Saved transcript:</p>
                    <p className="text-xs text-gray-700 italic">"{scenario.transcript}"</p>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">Popular matches to confirm manually:</p>
                  {scenario.entities.map(e => (
                    <div key={e.raw} className="flex items-center gap-2 p-2 bg-white border border-gray-200 rounded-xl mb-2">
                      <span>{e.icon}</span>
                      <span className="text-xs flex-1">{e.normalized}</span>
                      <Badge color="amber" size="xs">Needs Review</Badge>
                      <button className="text-xs text-green-600 font-semibold hover:underline">Add</button>
                    </div>
                  ))}
                  <div className="flex gap-2 mt-2">
                    <Button onClick={reset} variant="secondary" size="sm" className="flex-1">Retry Later</Button>
                    <Button onClick={reset} variant="primary" size="sm" className="flex-1">Save Note</Button>
                  </div>
                </div>
              )}

              {step === STEP.CONFIRMED && (
                <div className="text-center py-6 animate-slide-in">
                  <div className="text-4xl mb-2">✅</div>
                  <p className="text-sm font-bold text-green-700">Added to Intent Queue!</p>
                  <p className="text-xs text-gray-500 mt-1">{scenario.entities.length} item{scenario.entities.length > 1 ? 's' : ''} queued</p>
                  <Button onClick={reset} variant="secondary" size="sm" className="mt-4">Record Another</Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Flow summary */}
        <div className="flex-1 min-w-64 max-w-xs">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Voice Flow Steps</h3>
            <ol className="space-y-2">
              {[
                { n: 1, label: 'Tap microphone', icon: '🎤' },
                { n: 2, label: 'Speak naturally', icon: '💬' },
                { n: 3, label: 'AI transcribes', icon: '✦' },
                { n: 4, label: 'Entities parsed', icon: '🏷️' },
                { n: 5, label: 'Reminder detected', icon: '📅' },
                { n: 6, label: 'Confirm / Edit / Dismiss', icon: '✅' },
                { n: 7, label: 'Added to queue', icon: '📋' },
              ].map(s => (
                <li key={s.n} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-green-600 text-white text-xs flex items-center justify-center font-bold shrink-0">{s.n}</span>
                  <span className="text-sm">{s.icon}</span>
                  <span className="text-xs text-gray-600">{s.label}</span>
                </li>
              ))}
            </ol>
          </Card>

          <Card className="p-4 mt-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Fallback: Voice Failure</h3>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-amber-500 text-sm">⚠</span>
                <p className="text-xs text-gray-600">If transcription works but intent parsing fails → raw transcript saved as note</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-500 text-sm">⚠</span>
                <p className="text-xs text-gray-600">Manual product confirmation offered</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-500 text-sm">✓</span>
                <p className="text-xs text-gray-600">Input is never lost — saved for retry</p>
              </div>
            </div>
            <Button
              variant={showFallback ? 'amber' : 'secondary'}
              size="sm"
              className="w-full mt-3"
              onClick={() => { setShowFallback(!showFallback); reset(); }}
            >
              {showFallback ? '✓ Fallback Active' : 'Simulate Failure'}
            </Button>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
