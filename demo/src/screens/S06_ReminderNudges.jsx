import React, { useState } from 'react';
import { Badge, AITag, Card, Button, ScreenContainer } from '../components/shared.jsx';
import { reminderNudges } from '../data/mockData.js';

const PRIORITY_COLOR = { high: 'border-green-200 bg-green-50', medium: 'border-blue-200 bg-blue-50', low: 'border-gray-200 bg-gray-50' };
const PRIORITY_BADGE = { high: 'green', medium: 'blue', low: 'gray' };

export default function ReminderNudges() {
  const [nudges, setNudges] = useState(reminderNudges.map(n => ({ ...n, state: 'active', disabledType: false })));
  const [disabledTypes, setDisabledTypes] = useState([]);

  const addNow = id => setNudges(prev => prev.map(n => n.id === id ? { ...n, state: 'added' } : n));
  const snooze = id => setNudges(prev => prev.map(n => n.id === id ? { ...n, state: 'snoozed' } : n));
  const dismiss = id => setNudges(prev => prev.map(n => n.id === id ? { ...n, state: 'dismissed' } : n));
  const disableType = (id, reason) => {
    setDisabledTypes(prev => [...prev, reason]);
    setNudges(prev => prev.map(n => n.id === id ? { ...n, state: 'disabled' } : n));
  };
  const reset = () => { setNudges(reminderNudges.map(n => ({ ...n, state: 'active' }))); setDisabledTypes([]); };

  const active = nudges.filter(n => n.state === 'active');

  return (
    <ScreenContainer
      title="Screen 6: Reminder Nudges"
      subtitle="Proactive nudge states — habit-based, pattern-driven, AI-suggested reminders"
      badge={{ label: 'Widget Layer', color: 'green' }}
    >
      <div className="flex flex-wrap gap-6 items-start">

        {/* Notification-style nudge cards */}
        <div className="flex-1 min-w-80 max-w-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔔</span>
              <span className="text-sm font-bold text-gray-700">Active Nudges</span>
              <Badge color="green">{active.length}</Badge>
            </div>
            <Button onClick={reset} variant="ghost" size="xs">Reset all</Button>
          </div>

          <div className="space-y-3">
            {nudges.map(nudge => (
              <div key={nudge.id} className={`rounded-2xl border p-3 transition-all ${
                nudge.state === 'active' ? PRIORITY_COLOR[nudge.priority] :
                nudge.state === 'added' ? 'bg-green-100 border-green-300' :
                nudge.state === 'snoozed' ? 'bg-gray-50 border-gray-200 opacity-60' :
                nudge.state === 'dismissed' ? 'bg-gray-50 border-gray-200 opacity-40' :
                'bg-red-50 border-red-200 opacity-50'
              }`}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{nudge.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <AITag label={nudge.reason} />
                      <Badge color={PRIORITY_BADGE[nudge.priority]} size="xs">{nudge.priority} priority</Badge>
                    </div>
                    <p className="text-sm font-semibold text-gray-800 mb-2">{nudge.message}</p>

                    {/* Action buttons — only for active state */}
                    {nudge.state === 'active' && (
                      <div className="flex gap-1.5 flex-wrap">
                        <Button onClick={() => addNow(nudge.id)} variant="primary" size="xs">Add Now</Button>
                        <Button onClick={() => snooze(nudge.id)} variant="secondary" size="xs">⏸ Snooze</Button>
                        <Button onClick={() => dismiss(nudge.id)} variant="ghost" size="xs">✕ Dismiss</Button>
                        <Button onClick={() => disableType(nudge.id, nudge.reason)} variant="ghost" size="xs" className="text-red-500">
                          🚫 Disable this type
                        </Button>
                      </div>
                    )}

                    {/* State labels */}
                    {nudge.state === 'added' && (
                      <div className="flex items-center gap-1 text-xs text-green-700 font-semibold">
                        <span>✅</span> Added to Intent Queue
                      </div>
                    )}
                    {nudge.state === 'snoozed' && (
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <span>⏸</span> Snoozed — will resurface in 2 hours
                      </div>
                    )}
                    {nudge.state === 'dismissed' && (
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <span>✕</span> Dismissed
                      </div>
                    )}
                    {nudge.state === 'disabled' && (
                      <div className="flex items-center gap-1 text-xs text-red-500">
                        <span>🚫</span> This reminder type disabled
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {active.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <p className="text-3xl mb-2">🔕</p>
                <p className="text-sm font-semibold">No active nudges</p>
                <p className="text-xs mt-1">All handled — well done!</p>
                <Button onClick={reset} variant="secondary" size="sm" className="mt-3">Reset Demo</Button>
              </div>
            )}
          </div>

          {/* Disabled types list */}
          {disabledTypes.length > 0 && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="text-xs font-bold text-red-700 mb-2">🚫 Disabled reminder types:</p>
              {disabledTypes.map(t => (
                <div key={t} className="flex items-center justify-between">
                  <span className="text-xs text-red-600">{t}</span>
                  <button className="text-xs text-blue-600 hover:underline">Re-enable</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Examples & logic */}
        <div className="flex-1 min-w-64 max-w-xs space-y-4">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Nudge Trigger Sources</h3>
            <div className="space-y-2.5">
              {[
                { icon: '📅', label: 'Purchase cadence', desc: 'e.g. milk every Sunday' },
                { icon: '📦', label: 'Replenishment model', desc: 'e.g. cereal running low' },
                { icon: '🛒', label: 'Cart gap detection', desc: 'e.g. pasta without sauce' },
                { icon: '🎒', label: 'Seasonal patterns', desc: 'e.g. school week snacks' },
                { icon: '🏠', label: 'Household signals', desc: 'e.g. family size changes' },
              ].map(s => (
                <div key={s.label} className="flex items-start gap-2">
                  <span>{s.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">{s.label}</p>
                    <p className="text-xs text-gray-400">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Nudge Copy Examples</h3>
            <div className="space-y-2">
              {[
                'You usually buy milk every Sunday. Add it now?',
                'You may be running low on cereal.',
                'You added pasta but not sauce.',
                'Need lunch snacks for the kids this week?',
              ].map(msg => (
                <div key={msg} className="text-xs text-gray-600 bg-gray-50 rounded-lg p-2 border border-gray-100">
                  "{msg}"
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">User Controls</h3>
            <div className="space-y-2">
              {[
                { icon: '✅', label: 'Add Now', desc: 'Immediately add to queue' },
                { icon: '⏸', label: 'Snooze', desc: 'Re-surface in 2 hours' },
                { icon: '✕', label: 'Dismiss', desc: 'Remove for this session' },
                { icon: '🚫', label: 'Disable type', desc: 'Turn off this category' },
              ].map(c => (
                <div key={c.label} className="flex items-center gap-2">
                  <span>{c.icon}</span>
                  <span className="text-xs font-semibold text-gray-700 w-20">{c.label}</span>
                  <span className="text-xs text-gray-400">{c.desc}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
