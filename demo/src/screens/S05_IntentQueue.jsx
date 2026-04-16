import React, { useState } from 'react';
import { Badge, AITag, ConfidenceBadge, PriceLockBadge, Card, Button, ScreenContainer } from '../components/shared.jsx';
import { intentItems } from '../data/mockData.js';

const SOURCE_ICON = { confirmed: '✓', suggested: '✦', reminder: '📅' };
const SOURCE_COLOR = { confirmed: 'bg-green-50 border-green-200', suggested: 'bg-purple-50 border-purple-200', reminder: 'bg-blue-50 border-blue-200' };

export default function IntentQueue() {
  const [items, setItems] = useState(intentItems.map(i => ({ ...i, dismissed: false, inCart: false })));
  const [filter, setFilter] = useState('all');

  const dismiss = id => setItems(prev => prev.map(i => i.id === id ? { ...i, dismissed: true } : i));
  const moveToCart = id => setItems(prev => prev.map(i => i.id === id ? { ...i, inCart: true } : i));
  const snooze = id => setItems(prev => prev.map(i => i.id === id ? { ...i, snoozed: true } : i));

  const visible = items.filter(i => {
    if (i.dismissed || i.inCart) return false;
    if (filter === 'all') return true;
    return i.status === filter;
  });

  const cartCount = items.filter(i => i.inCart).length;

  const moveAll = () => setItems(prev => prev.map(i =>
    (!i.dismissed && !i.inCart && (filter === 'all' || i.status === filter)) ? { ...i, inCart: true } : i
  ));

  return (
    <ScreenContainer
      title="Screen 5: Intent Queue"
      subtitle="Full queue of captured, suggested, and reminder items — manage before moving to cart"
      badge={{ label: 'Widget Layer', color: 'green' }}
    >
      <div className="flex flex-wrap gap-6 items-start">

        {/* Queue panel */}
        <div className="flex-1 min-w-80">
          <Card className="overflow-hidden">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">📋</span>
                <span className="text-sm font-bold text-gray-800">Intent Queue</span>
                <Badge color="green">{visible.length} items</Badge>
              </div>
              <div className="flex items-center gap-2">
                {cartCount > 0 && <Badge color="blue">{cartCount} in cart</Badge>}
                <Button onClick={moveAll} variant="primary" size="xs">Move All →</Button>
              </div>
            </div>

            {/* Filter tabs */}
            <div className="flex bg-gray-50 border-b border-gray-100 px-2 pt-2">
              {[
                { key: 'all', label: 'All' },
                { key: 'confirmed', label: '✓ Confirmed' },
                { key: 'suggested', label: '✦ Suggested' },
                { key: 'reminder', label: '📅 Reminders' },
              ].map(f => (
                <button key={f.key} onClick={() => setFilter(f.key)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-t-lg transition-colors mr-1 ${
                    filter === f.key ? 'bg-white border border-b-white border-gray-200 text-green-700' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >{f.label}</button>
              ))}
            </div>

            {/* Items */}
            <div className="p-3 space-y-2 max-h-[500px] overflow-y-auto">
              {visible.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  <p className="text-2xl mb-1">✓</p>
                  <p className="text-sm">All items moved to cart or dismissed</p>
                </div>
              )}
              {visible.map(item => {
                const isArray = Array.isArray(item.normalized);
                return (
                  <div key={item.id} className={`border rounded-xl p-3 transition-all ${SOURCE_COLOR[item.status]} ${item.snoozed ? 'opacity-50' : ''}`}>
                    <div className="flex items-start gap-2.5">
                      {/* Icon */}
                      <div className="text-xl shrink-0 mt-0.5">
                        {item.category === 'Dairy' ? '🥛' :
                         item.category === 'Snacks' ? '🍫' :
                         item.category === 'Household' ? '🧴' :
                         item.category === 'Bakery' ? '🍞' :
                         item.category === 'Pantry' ? '🍝' : '🛒'}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              {isArray ? item.normalized.join(' · ') : item.normalized}
                            </p>
                            <p className="text-xs text-gray-400 italic">"{item.raw}"</p>
                          </div>
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            <ConfidenceBadge level={item.confidenceLabel} />
                            {item.priceLock?.eligible && (
                              <PriceLockBadge active={item.priceLock.locked} />
                            )}
                          </div>
                        </div>

                        {/* Tags row */}
                        <div className="flex flex-wrap gap-1 mb-2">
                          <AITag label={item.label} />
                          {item.note && (
                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{item.note}</span>
                          )}
                          {item.reminderDate && (
                            <Badge color="blue" size="xs">📅 {item.reminderDate}</Badge>
                          )}
                        </div>

                        {/* Priority + frequency */}
                        <div className="flex items-center gap-2 mb-2 text-xs text-gray-500">
                          {item.daysUntilNeeded === 0 && <span className="text-green-600 font-semibold">Needed now</span>}
                          {item.daysUntilNeeded > 0 && <span>Needed in {item.daysUntilNeeded}d</span>}
                          <span>·</span>
                          <span>{item.category}</span>
                          {item.priceLock?.price && <span>· ${item.priceLock.price}</span>}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-1.5 flex-wrap">
                          <Button onClick={() => moveToCart(item.id)} variant="primary" size="xs">
                            🛒 Move to Cart
                          </Button>
                          <Button variant="secondary" size="xs">✏️ Edit</Button>
                          {!item.snoozed && (
                            <Button onClick={() => snooze(item.id)} variant="ghost" size="xs">⏸ Snooze</Button>
                          )}
                          <Button onClick={() => dismiss(item.id)} variant="ghost" size="xs">✕</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Cart items summary */}
              {cartCount > 0 && (
                <div className="border border-green-200 rounded-xl p-3 bg-green-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>🛒</span>
                      <span className="text-sm font-semibold text-green-800">{cartCount} items in cart</span>
                    </div>
                    <Button variant="primary" size="xs">Go to Cart →</Button>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Legend + info */}
        <div className="flex-1 min-w-64 max-w-xs space-y-4">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Item Status Types</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">✓</span>
                <div>
                  <p className="text-xs font-semibold text-gray-700">Confirmed</p>
                  <p className="text-xs text-gray-400">User explicitly added or accepted</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-xs font-bold text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full">✦</span>
                <div>
                  <p className="text-xs font-semibold text-gray-700">Suggested</p>
                  <p className="text-xs text-gray-400">AI-generated based on patterns</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">📅</span>
                <div>
                  <p className="text-xs font-semibold text-gray-700">Reminder</p>
                  <p className="text-xs text-gray-400">Scheduled from voice/text with time</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Queue Actions</h3>
            <div className="space-y-2">
              {[
                { icon: '🛒', label: 'Move to Cart', desc: 'Sends item to purchase flow' },
                { icon: '✏️', label: 'Edit', desc: 'Change product or quantity' },
                { icon: '✓', label: 'Confirm', desc: 'Approve AI-suggested item' },
                { icon: '⏸', label: 'Snooze', desc: 'Defer for later review' },
                { icon: '✕', label: 'Dismiss', desc: 'Remove from queue' },
              ].map(a => (
                <div key={a.label} className="flex items-center gap-2">
                  <span className="text-sm w-5">{a.icon}</span>
                  <span className="text-xs font-semibold text-gray-700 w-16">{a.label}</span>
                  <span className="text-xs text-gray-400">{a.desc}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">AI-Driven Signals</h3>
            <div className="space-y-2">
              {[
                { icon: '🔄', label: 'Replenishment cycle detection' },
                { icon: '📊', label: 'Purchase frequency scoring' },
                { icon: '🏠', label: 'Household pattern matching' },
                { icon: '📅', label: 'Reminder schedule extraction' },
                { icon: '🏷️', label: 'Category & SKU mapping' },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-2">
                  <span>{s.icon}</span>
                  <span className="text-xs text-gray-600">{s.label}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
