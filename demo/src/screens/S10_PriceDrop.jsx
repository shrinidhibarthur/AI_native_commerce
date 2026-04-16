import React, { useState } from 'react';
import { Badge, PriceLockBadge, CountdownTimer, Card, Button, PhoneFrame, ScreenContainer } from '../components/shared.jsx';

const DROPS = [
  { id: 1, name: 'Free Range Eggs 12ct', brand: 'Happy Egg Co.', icon: '🥚', lockedPrice: 5.49, newPrice: 3.35, savings: 2.14, qty: 1, timeLeft: '36h 10m' },
  { id: 2, name: 'Organic Whole Milk', brand: 'Horizon Organic', icon: '🥛', lockedPrice: 4.99, newPrice: 4.49, savings: 0.50, qty: 2, timeLeft: '47h 22m' },
];

const STABLE = [
  { id: 3, name: 'Sourdough Bread', icon: '🍞', lockedPrice: 3.49, qty: 1, timeLeft: '24h 05m' },
  { id: 4, name: 'Granola Bars 6pk', icon: '🍫', lockedPrice: 7.99, qty: 2, timeLeft: '12h 30m' },
];

export default function PriceDrop() {
  const [viewed, setViewed] = useState({ 1: false, 2: false });
  const totalSavings = DROPS.reduce((s, d) => s + d.savings * d.qty, 0);

  return (
    <ScreenContainer
      title="Screen 10: Price Drop Scenario"
      subtitle="Simulated price drops after lock — shown in both widget and cart, applied automatically"
      badge={{ label: 'Cart Layer', color: 'blue' }}
    >
      <div className="flex flex-wrap gap-10 items-start">

        {/* Widget view */}
        <PhoneFrame title="Widget View" subtitle="Price drop notification">
          <div className="h-full bg-gradient-to-b from-green-50 to-white p-3 pt-8 flex flex-col gap-2.5">
            {/* Drop notification banner */}
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">📉</span>
                <p className="text-white font-bold text-xs">Good news — prices dropped!</p>
              </div>
              <p className="text-emerald-100 text-xs">You saved <strong className="text-white">${totalSavings.toFixed(2)}</strong> automatically.</p>
            </div>

            {/* Widget card */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-3 flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-gray-800">🛍️ Smart Intent</span>
                <Badge color="green" size="xs">2 drops</Badge>
              </div>

              {DROPS.map(drop => (
                <div key={drop.id} className="bg-green-50 border border-green-200 rounded-xl p-2 mb-1.5">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-lg">{drop.icon}</span>
                    <span className="text-xs font-semibold text-gray-700 flex-1 truncate">{drop.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-bold text-green-700">${drop.newPrice.toFixed(2)}</span>
                      <span className="text-xs text-gray-400 line-through ml-1">${drop.lockedPrice}</span>
                    </div>
                    <Badge color="green" size="xs">−${drop.savings.toFixed(2)}</Badge>
                  </div>
                </div>
              ))}

              {STABLE.map(item => (
                <div key={item.id} className="flex items-center gap-2 py-1 border-b border-gray-100 last:border-0">
                  <span>{item.icon}</span>
                  <span className="flex-1 text-xs text-gray-600">{item.name}</span>
                  <span className="text-xs font-bold text-green-700">${item.lockedPrice} 🔒</span>
                </div>
              ))}

              <div className="flex gap-1.5 mt-2">
                <button className="flex-1 text-xs bg-gray-100 text-gray-700 py-1.5 rounded-xl font-semibold">View Savings</button>
                <button className="flex-1 text-xs bg-green-600 text-white py-1.5 rounded-xl font-semibold">Go to Cart 🛒</button>
              </div>
            </div>
          </div>
        </PhoneFrame>

        {/* Cart view */}
        <div className="flex-1 min-w-80 max-w-lg">
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">🛒</span>
                <span className="text-white font-bold">Cart — Price Drop Applied</span>
              </div>
              <Badge color="green" size="xs">💚 Saved ${totalSavings.toFixed(2)}</Badge>
            </div>

            {/* Drop highlight banner */}
            <div className="m-3 bg-green-50 border border-green-300 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">📉</span>
                <div>
                  <p className="text-sm font-bold text-green-800">Locked items dropped in price!</p>
                  <p className="text-xs text-green-600">Lower prices applied automatically — no action needed.</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-700">Total savings this session</span>
                <span className="text-lg font-bold text-green-700">${totalSavings.toFixed(2)}</span>
              </div>
            </div>

            {/* Price-dropped items */}
            <div className="px-3 pb-1">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Price Dropped Items</p>
              {DROPS.map(drop => (
                <div key={drop.id} className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-2xl mb-2">
                  <div className="text-3xl">{drop.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-800">{drop.name}</p>
                    <p className="text-xs text-gray-400">{drop.brand} · Qty {drop.qty}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <PriceLockBadge active />
                      <CountdownTimer timeStr={drop.timeLeft} small />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-green-700">${drop.newPrice.toFixed(2)}</p>
                    <p className="text-xs text-gray-400 line-through">${drop.lockedPrice}</p>
                    <Badge color="green" size="xs">−${(drop.savings * drop.qty).toFixed(2)}</Badge>
                  </div>
                </div>
              ))}
            </div>

            {/* Stable locked items */}
            <div className="px-3 pb-3">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Still Locked</p>
              {STABLE.map(item => (
                <div key={item.id} className="flex items-center gap-2.5 p-2.5 border border-gray-100 rounded-xl mb-1.5 bg-white">
                  <span className="text-xl">{item.icon}</span>
                  <span className="flex-1 text-sm font-medium text-gray-700">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-green-700">${item.lockedPrice}</span>
                    <CountdownTimer timeStr={item.timeLeft} small />
                  </div>
                </div>
              ))}
            </div>

            <div className="px-3 pb-3">
              <Button variant="primary" size="lg" className="w-full">Checkout →</Button>
            </div>
          </Card>
        </div>

        {/* Savings summary */}
        <div className="flex-1 min-w-60 max-w-xs space-y-4">
          <Card className="p-4 border-green-200 bg-green-50">
            <div className="text-center mb-3">
              <div className="text-4xl mb-1">📉</div>
              <h3 className="text-lg font-bold text-green-800">Total Savings</h3>
              <p className="text-3xl font-bold text-green-700">${totalSavings.toFixed(2)}</p>
              <p className="text-xs text-green-600 mt-1">Applied automatically</p>
            </div>
            <div className="space-y-1.5">
              {DROPS.map(drop => (
                <div key={drop.id} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1">{drop.icon} {drop.name}</span>
                  <span className="font-bold text-green-700">−${(drop.savings * drop.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Price Drop Messages</h3>
            <div className="space-y-2">
              {[
                '"Good news — your locked item dropped in price."',
                '"You saved $2.14 automatically."',
                '"No action needed — lower price applied."',
                '"You\'re still protected until timer expires."',
              ].map(msg => (
                <div key={msg} className="bg-green-50 rounded-lg p-2 text-xs text-green-800 italic font-medium">
                  {msg}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-2">Drop Logic Rules</h3>
            <div className="space-y-2 text-xs text-gray-600">
              <p>• Drop applied automatically — no user action</p>
              <p>• Original locked price shown as reference</p>
              <p>• Cart total updates in real time</p>
              <p>• Widget notification triggered immediately</p>
              <p>• Savings summary shown at checkout</p>
              <p>• Lock timer continues unchanged</p>
            </div>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
