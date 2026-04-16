import React, { useState } from 'react';
import { Badge, AITag, PriceLockBadge, CountdownTimer, Card, Button, PhoneFrame, ScreenContainer } from '../components/shared.jsx';

const LOCKED_ITEMS = [
  { id: 1, name: 'Organic Whole Milk', brand: 'Horizon Organic', icon: '🥛', lockedPrice: 4.99, currentPrice: 4.99, timeLeft: '36h 22m', dropped: false },
  { id: 2, name: 'Free Range Eggs', brand: 'Happy Egg Co.', icon: '🥚', lockedPrice: 5.49, currentPrice: 3.35, timeLeft: '12h 04m', dropped: true, savings: 2.14 },
];

const ELIGIBLE_ITEMS = [
  { id: 3, name: 'Sourdough Bread', icon: '🍞', price: 3.49, duration: '48h' },
  { id: 4, name: 'Granola Bars 6pk', icon: '🍫', price: 7.99, duration: '24h' },
];

export default function PriceLockWidget() {
  const [widgetState, setWidgetState] = useState('A');
  const [lockedItems, setLockedItems] = useState(LOCKED_ITEMS);
  const [eligible, setEligible] = useState(ELIGIBLE_ITEMS);
  const [justLocked, setJustLocked] = useState(null);

  const lockItem = (item) => {
    setLockedItems(prev => [...prev, { ...item, lockedPrice: item.price, currentPrice: item.price, timeLeft: item.duration, dropped: false }]);
    setEligible(prev => prev.filter(i => i.id !== item.id));
    setJustLocked(item.id);
    setTimeout(() => setJustLocked(null), 2000);
  };

  return (
    <ScreenContainer
      title="Screen 7: Price Lock in Widget"
      subtitle="Price Lock is visible and actionable directly from the widget — not just in the cart"
      badge={{ label: 'Widget Layer', color: 'green' }}
    >
      {/* State toggle */}
      <div className="flex gap-2 mb-6">
        <Button variant={widgetState === 'A' ? 'primary' : 'secondary'} size="sm" onClick={() => setWidgetState('A')}>
          State A: Available Lock
        </Button>
        <Button variant={widgetState === 'B' ? 'primary' : 'secondary'} size="sm" onClick={() => setWidgetState('B')}>
          State B: Active Lock
        </Button>
        <Button variant={widgetState === 'C' ? 'primary' : 'secondary'} size="sm" onClick={() => setWidgetState('C')}>
          State C: Price Dropped
        </Button>
      </div>

      <div className="flex flex-wrap gap-10 items-start">

        {/* State A: Available lock offer */}
        {widgetState === 'A' && (
          <>
            <PhoneFrame title="State A: Available Lock Offer" subtitle="Lock CTA presented in widget">
              <div className="h-full bg-gradient-to-b from-green-50 to-white p-3 pt-10 flex flex-col gap-3">
                {/* Widget header */}
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <span>🛍️</span>
                      <span className="text-xs font-bold text-gray-800">Smart Intent</span>
                    </div>
                    <Badge color="green" size="xs">3 items</Badge>
                  </div>

                  {/* Price lock offer card */}
                  <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-3 mb-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">🔓</span>
                      <div>
                        <p className="text-white font-bold text-xs">Lock today's price on 3 items</p>
                        <p className="text-green-200 text-xs">Eligible for 48-hour protection</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {['🥛','🥚','🍞'].map(i => <span key={i} className="text-sm">{i}</span>)}
                      </div>
                      <button className="bg-white text-green-700 text-xs font-bold px-3 py-1 rounded-lg hover:bg-green-50 transition-colors">
                        Lock Prices
                      </button>
                    </div>
                  </div>

                  {/* Eligible items */}
                  {eligible.map(item => (
                    <div key={item.id} className="flex items-center gap-2 py-1.5 border-b border-gray-100 last:border-0">
                      <span>{item.icon}</span>
                      <span className="flex-1 text-xs font-medium text-gray-700">{item.name}</span>
                      <span className="text-xs text-gray-500">${item.price}</span>
                      <button
                        onClick={() => lockItem(item)}
                        className="text-xs text-green-600 font-bold hover:underline"
                      >Lock</button>
                    </div>
                  ))}

                  {justLocked && (
                    <div className="bg-green-50 rounded-lg p-2 text-center mt-2 animate-slide-in">
                      <p className="text-xs text-green-700 font-semibold">🔒 Price locked!</p>
                    </div>
                  )}

                  <div className="flex gap-1.5 mt-2">
                    <button className="flex-1 text-xs bg-gray-100 text-gray-700 py-1.5 rounded-xl font-semibold">Open Queue</button>
                    <button className="flex-1 text-xs bg-green-600 text-white py-1.5 rounded-xl font-semibold">Go to Cart 🛒</button>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            <div className="flex-1 min-w-64 max-w-sm space-y-4">
              <Card className="p-4">
                <h3 className="text-sm font-bold text-gray-700 mb-3">State A: Available Offer</h3>
                <div className="space-y-2 text-xs text-gray-600">
                  <p>• Widget detects items in queue eligible for Price Lock</p>
                  <p>• Compact offer card surfaces in the widget</p>
                  <p>• "Lock Prices" CTA triggers the lock flow</p>
                  <p>• Individual item lock also available inline</p>
                  <p>• Lock duration shown upfront (24h / 48h)</p>
                </div>
              </Card>
              <Card className="p-4">
                <p className="text-xs font-bold text-gray-600 mb-2">Widget copy:</p>
                <div className="space-y-2">
                  <div className="bg-green-50 rounded-lg p-2 text-xs text-green-800 font-medium">"Lock today's price on 3 items"</div>
                  <div className="bg-green-50 rounded-lg p-2 text-xs text-green-800 font-medium">"Eligible for 48-hour protection"</div>
                </div>
              </Card>
            </div>
          </>
        )}

        {/* State B: Active Lock */}
        {widgetState === 'B' && (
          <>
            <PhoneFrame title="State B: Active Lock" subtitle="Lock confirmed and timer running">
              <div className="h-full bg-gradient-to-b from-green-50 to-white p-3 pt-10 flex flex-col gap-3">
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5">
                      <span>🛍️</span>
                      <span className="text-xs font-bold text-gray-800">Smart Intent</span>
                    </div>
                    <Badge color="green" size="xs">2 locked</Badge>
                  </div>

                  {lockedItems.filter(i => !i.dropped).map(item => (
                    <div key={item.id} className="bg-green-50 border border-green-200 rounded-xl p-2.5 mb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl">{item.icon}</span>
                        <div className="flex-1">
                          <p className="text-xs font-bold text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.brand}</p>
                        </div>
                        <PriceLockBadge active />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-sm font-bold text-green-700">${item.lockedPrice}</span>
                          <span className="text-xs text-gray-400 ml-1">locked</span>
                        </div>
                        <CountdownTimer timeStr={item.timeLeft} small />
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-1.5 mt-2">
                    <button className="flex-1 text-xs bg-gray-100 text-gray-700 py-1.5 rounded-xl font-semibold">View Locks</button>
                    <button className="flex-1 text-xs bg-green-600 text-white py-1.5 rounded-xl font-semibold">Go to Cart 🛒</button>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            <div className="flex-1 min-w-64 max-w-sm space-y-4">
              <Card className="p-4">
                <h3 className="text-sm font-bold text-gray-700 mb-3">State B: Active Lock Display</h3>
                <div className="space-y-2 text-xs text-gray-600">
                  <p>• Each locked item shows product name + brand</p>
                  <p>• Locked price displayed prominently</p>
                  <p>• Countdown timer shows time remaining</p>
                  <p>• "Price Protected" badge for visual trust</p>
                  <p>• Multiple locks shown compactly in widget</p>
                </div>
              </Card>
              <Card className="p-4">
                <h3 className="text-sm font-bold text-gray-700 mb-2">Active Lock Data</h3>
                {lockedItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div className="flex items-center gap-2">
                      <span>{item.icon}</span>
                      <span className="text-xs font-semibold text-gray-700">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-green-700">${item.lockedPrice} locked</p>
                      <p className="text-xs text-gray-400">{item.timeLeft} left</p>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          </>
        )}

        {/* State C: Price Dropped */}
        {widgetState === 'C' && (
          <>
            <PhoneFrame title="State C: Price Dropped!" subtitle="Auto savings applied in widget">
              <div className="h-full bg-gradient-to-b from-green-50 to-white p-3 pt-10 flex flex-col gap-3">
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5">
                      <span>🛍️</span>
                      <span className="text-xs font-bold text-gray-800">Smart Intent</span>
                    </div>
                    <Badge color="green" size="xs">Savings applied</Badge>
                  </div>

                  {/* Price drop card */}
                  <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl p-3 mb-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">📉</span>
                      <div>
                        <p className="text-white font-bold text-xs">Price dropped. You saved $2.14.</p>
                        <p className="text-emerald-100 text-xs">Applied automatically to your lock</p>
                      </div>
                    </div>
                  </div>

                  {/* Dropped item */}
                  {lockedItems.filter(i => i.dropped).map(item => (
                    <div key={item.id} className="bg-green-50 border border-green-300 rounded-xl p-2.5 mb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl">{item.icon}</span>
                        <div className="flex-1">
                          <p className="text-xs font-bold text-gray-800">{item.name}</p>
                        </div>
                        <Badge color="green" size="xs">📉 Dropped</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-sm font-bold text-green-700">${item.currentPrice.toFixed(2)}</span>
                          <span className="text-xs text-gray-400 line-through ml-1.5">${item.lockedPrice}</span>
                        </div>
                        <div className="text-right">
                          <Badge color="green" size="xs">Saved ${item.savings}</Badge>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Other locked */}
                  {lockedItems.filter(i => !i.dropped).map(item => (
                    <div key={item.id} className="flex items-center gap-2 py-1.5 border-b border-gray-100 last:border-0">
                      <span>{item.icon}</span>
                      <span className="flex-1 text-xs font-medium text-gray-700">{item.name}</span>
                      <span className="text-xs font-bold text-green-700">${item.lockedPrice} 🔒</span>
                      <CountdownTimer timeStr={item.timeLeft} small />
                    </div>
                  ))}

                  <div className="flex gap-1.5 mt-2">
                    <button className="flex-1 text-xs bg-gray-100 text-gray-700 py-1.5 rounded-xl font-semibold">View Details</button>
                    <button className="flex-1 text-xs bg-green-600 text-white py-1.5 rounded-xl font-semibold">Go to Cart 🛒</button>
                  </div>
                </div>
              </div>
            </PhoneFrame>

            <div className="flex-1 min-w-64 max-w-sm space-y-4">
              <Card className="p-4 border-green-200 bg-green-50">
                <h3 className="text-sm font-bold text-green-800 mb-3">State C: Price Drop Behavior</h3>
                <div className="space-y-2 text-xs text-green-700">
                  <p>• Proactive widget notification when price drops</p>
                  <p>• Lower price automatically applied during lock window</p>
                  <p>• Original locked price shown as strikethrough</p>
                  <p>• Savings amount highlighted prominently</p>
                  <p>• Trust reinforcement: "Applied automatically"</p>
                </div>
              </Card>
              <Card className="p-4">
                <h3 className="text-sm font-bold text-gray-700 mb-2">Widget copy for drops:</h3>
                <div className="space-y-2">
                  {[
                    '"Price dropped. You saved $2.14."',
                    '"Applied automatically to your lock"',
                    '"You\'re still protected from increases"',
                  ].map(c => (
                    <div key={c} className="bg-green-50 rounded-lg p-2 text-xs text-green-800 font-medium">{c}</div>
                  ))}
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </ScreenContainer>
  );
}
