import React, { useState } from 'react';
import { Badge, AITag, PriceLockBadge, CountdownTimer, Card, Button, ScreenContainer } from '../components/shared.jsx';
import { cartItems } from '../data/mockData.js';

const SOURCE_LABEL = {
  intent: { label: 'From Intent Queue', color: 'green', icon: '📋' },
  'ai-suggested': { label: 'AI Suggested', color: 'purple', icon: '✦' },
  user: { label: 'Added by you', color: 'gray', icon: '👤' },
};

export default function CartPage() {
  const [items, setItems] = useState(cartItems.map(i => ({ ...i })));
  const [lockingId, setLockingId] = useState(null);
  const [basketLocked, setBasketLocked] = useState(false);

  const lockItem = (id) => {
    setLockingId(id);
    setTimeout(() => {
      setItems(prev => prev.map(i => i.id === id
        ? { ...i, priceLock: { ...i.priceLock, locked: true, lockedPrice: i.price, timeLeft: '48h 00m' } }
        : i
      ));
      setLockingId(null);
    }, 1000);
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const savings = items.filter(i => i.priceLock?.dropped).reduce((s, i) => s + i.priceLock.savings * i.qty, 0);
  const lockedCount = items.filter(i => i.priceLock?.locked).length;

  return (
    <ScreenContainer
      title="Screen 8: Cart Page"
      subtitle="Handoff from Intent Queue to purchase — item-level and basket-level Price Lock"
      badge={{ label: 'Cart Layer', color: 'blue' }}
    >
      <div className="flex flex-wrap gap-6 items-start">

        {/* Cart items */}
        <div className="flex-1 min-w-80">
          <Card className="overflow-hidden">
            <div className="bg-blue-600 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">🛒</span>
                <span className="text-white font-bold">Your Cart</span>
                <Badge color="blue" size="xs">{items.length} items</Badge>
              </div>
              {savings > 0 && (
                <Badge color="green" size="xs">💚 Saved ${savings.toFixed(2)}</Badge>
              )}
            </div>

            {/* Basket-level price lock */}
            {!basketLocked ? (
              <div className="mx-3 mt-3 bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-white font-bold text-sm">🔒 Lock this basket's price</p>
                  <p className="text-green-200 text-xs">24-hour protection on your full order</p>
                </div>
                <Button onClick={() => setBasketLocked(true)} variant="secondary" size="sm" className="shrink-0">
                  Lock Basket
                </Button>
              </div>
            ) : (
              <div className="mx-3 mt-3 bg-green-50 border border-green-300 rounded-xl p-3 flex items-center gap-3">
                <span className="text-xl">🔒</span>
                <div className="flex-1">
                  <p className="text-green-800 font-bold text-sm">Basket price locked</p>
                  <p className="text-green-600 text-xs">Protected for 24 hours</p>
                </div>
                <CountdownTimer timeStr="23h 58m" small />
              </div>
            )}

            {/* Item list */}
            <div className="p-3 space-y-2 max-h-[520px] overflow-y-auto">
              {items.map(item => {
                const src = SOURCE_LABEL[item.source];
                const isLocking = lockingId === item.id;
                return (
                  <div key={item.id} className={`border rounded-2xl p-3 transition-all ${
                    item.priceLock?.dropped ? 'border-green-300 bg-green-50' : 'border-gray-100 bg-white'
                  }`}>
                    <div className="flex items-start gap-3">
                      {/* Emoji icon */}
                      <div className="text-3xl w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-100 shrink-0">
                        {item.image}
                      </div>

                      {/* Item info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <div>
                            <p className="text-sm font-bold text-gray-800">{item.name}</p>
                            <p className="text-xs text-gray-400">{item.brand}</p>
                          </div>
                          <div className="text-right shrink-0">
                            {item.priceLock?.dropped ? (
                              <div>
                                <p className="text-sm font-bold text-green-700">${(item.price * item.qty).toFixed(2)}</p>
                                <p className="text-xs text-gray-400 line-through">${(item.priceLock.lockedPrice * item.qty).toFixed(2)}</p>
                              </div>
                            ) : (
                              <p className="text-sm font-bold text-gray-800">${(item.price * item.qty).toFixed(2)}</p>
                            )}
                          </div>
                        </div>

                        {/* Source + qty row */}
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                            item.source === 'intent' ? 'bg-green-100 text-green-700' :
                            item.source === 'ai-suggested' ? 'bg-purple-100 text-purple-700' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {src.icon} {src.label}
                          </span>
                          <span className="text-xs text-gray-400">Qty: {item.qty}</span>
                        </div>

                        {/* Price lock section */}
                        <div className="mt-2">
                          {item.priceLock?.locked ? (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <PriceLockBadge active />
                                <CountdownTimer timeStr={item.priceLock.timeLeft} small />
                              </div>
                              {item.priceLock.dropped && (
                                <Badge color="green" size="xs">📉 Saved ${item.priceLock.savings}</Badge>
                              )}
                            </div>
                          ) : item.priceLock?.eligible ? (
                            <div className="flex items-center justify-between">
                              <div className="text-xs text-gray-500">
                                <span>Lock at ${item.priceLock.price} · </span>
                                <span className="text-green-600">48h protection</span>
                              </div>
                              <Button
                                onClick={() => lockItem(item.id)}
                                variant={isLocking ? 'secondary' : 'outline_green'}
                                size="xs"
                                disabled={isLocking}
                              >
                                {isLocking ? '⏳ Locking...' : '🔒 Lock Price'}
                              </Button>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">Not eligible for price lock</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Cart summary */}
        <div className="flex-1 min-w-64 max-w-xs space-y-4">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Order Summary</h3>
            <div className="space-y-2 mb-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal ({items.length} items)</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Price lock savings</span>
                  <span className="font-bold">−${savings.toFixed(2)}</span>
                </div>
              )}
              <div className="border-t border-gray-100 pt-2 flex justify-between">
                <span className="font-bold text-gray-800">Estimated Total</span>
                <span className="font-bold text-gray-900 text-lg">${(subtotal - savings).toFixed(2)}</span>
              </div>
            </div>
            <Button variant="primary" size="lg" className="w-full">
              Checkout →
            </Button>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Price Lock Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-600">
                <span>Locked items</span>
                <span className="font-bold text-green-700">{lockedCount}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Eligible (unlocked)</span>
                <span className="font-bold text-gray-700">{items.filter(i => i.priceLock?.eligible && !i.priceLock?.locked).length}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Price drops applied</span>
                <span className="font-bold text-green-700">{items.filter(i => i.priceLock?.dropped).length}</span>
              </div>
              <div className="flex justify-between text-xs text-green-600 border-t border-gray-100 pt-2">
                <span className="font-semibold">Total savings</span>
                <span className="font-bold">${savings.toFixed(2)}</span>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Cart Composition</h3>
            <div className="space-y-2">
              {Object.entries(SOURCE_LABEL).map(([key, src]) => {
                const count = items.filter(i => i.source === key).length;
                return (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">{src.icon} {src.label}</span>
                    <Badge color={src.color} size="xs">{count}</Badge>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* AI suggested add-ons */}
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <AITag label="AI Suggested" />
              <span className="text-xs text-gray-500">You might also need:</span>
            </div>
            {[
              { icon: '🫙', name: 'Greek Yogurt 32oz', price: 5.49 },
              { icon: '🧃', name: 'Apple Juice 64oz', price: 4.29 },
            ].map(s => (
              <div key={s.name} className="flex items-center gap-2 py-1.5">
                <span>{s.icon}</span>
                <span className="flex-1 text-xs text-gray-700">{s.name}</span>
                <span className="text-xs text-gray-500">${s.price}</span>
                <Button variant="secondary" size="xs">+ Add</Button>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
