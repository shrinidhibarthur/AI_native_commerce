import React, { useState } from 'react';
import { Badge, PriceLockBadge, CountdownTimer, Card, Button, ScreenContainer } from '../components/shared.jsx';

const LOCKED_ITEMS = [
  { id: 1, name: 'Organic Whole Milk', brand: 'Horizon Organic', icon: '🥛', lockedPrice: 4.99, qty: 2, duration: '48h' },
  { id: 2, name: 'Free Range Eggs 12ct', brand: 'Happy Egg Co.', icon: '🥚', lockedPrice: 5.49, qty: 1, duration: '48h' },
  { id: 3, name: 'Sourdough Bread Loaf', brand: 'Acme Bakery', icon: '🍞', lockedPrice: 3.49, qty: 1, duration: '48h' },
];

export default function PriceLockConfirm() {
  const [step, setStep] = useState('offer'); // offer → confirming → confirmed
  const [source, setSource] = useState('cart'); // cart | widget

  const total = LOCKED_ITEMS.reduce((s, i) => s + i.lockedPrice * i.qty, 0);

  return (
    <ScreenContainer
      title="Screen 9: Price Lock Confirmation"
      subtitle="Post-lock confirmation screen — trust building, protection details, automatic drop benefit"
      badge={{ label: 'Cart Layer', color: 'blue' }}
    >
      <div className="flex gap-3 mb-6">
        <Button variant={source === 'cart' ? 'primary' : 'secondary'} size="sm" onClick={() => { setSource('cart'); setStep('offer'); }}>
          From Cart
        </Button>
        <Button variant={source === 'widget' ? 'primary' : 'secondary'} size="sm" onClick={() => { setSource('widget'); setStep('offer'); }}>
          From Widget
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setStep('offer')}>Reset</Button>
      </div>

      <div className="flex flex-wrap gap-6 items-start">

        {/* Confirmation flow panel */}
        <div className="flex-1 min-w-80 max-w-md">

          {/* Step: Offer */}
          {step === 'offer' && (
            <Card className="overflow-hidden animate-slide-in">
              <div className="bg-green-600 px-4 py-4 text-center">
                <span className="text-4xl">🔒</span>
                <h2 className="text-white font-bold text-lg mt-2">Lock Your Prices</h2>
                <p className="text-green-200 text-sm mt-1">
                  {source === 'cart' ? 'From your cart' : 'From your widget'}
                </p>
              </div>

              <div className="p-4">
                <p className="text-sm text-gray-600 mb-4 text-center">
                  Lock today's prices for <strong>48 hours</strong>. If prices drop, you automatically get the lower price.
                </p>

                {/* Items to lock */}
                <div className="space-y-2 mb-4">
                  {LOCKED_ITEMS.map(item => (
                    <div key={item.id} className="flex items-center gap-2.5 p-2 bg-green-50 rounded-xl border border-green-100">
                      <span className="text-xl">{item.icon}</span>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-800">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.brand} · Qty {item.qty}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-green-700">${item.lockedPrice}</p>
                        <p className="text-xs text-gray-400">each</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 rounded-xl p-3 mb-4 flex justify-between">
                  <span className="text-sm text-gray-600">Total locked value</span>
                  <span className="text-sm font-bold text-gray-800">${total.toFixed(2)}</span>
                </div>

                {/* Trust bullets */}
                <div className="space-y-2 mb-4">
                  {[
                    { icon: '🛡️', text: 'Protected against price increases for 48 hours' },
                    { icon: '📉', text: 'If the price drops, you automatically get the lower price' },
                    { icon: '🛒', text: 'Items remain in your cart — checkout anytime' },
                    { icon: '🔓', text: 'Cancel any lock from your cart before checkout' },
                  ].map(t => (
                    <div key={t.icon} className="flex items-start gap-2">
                      <span className="text-sm">{t.icon}</span>
                      <p className="text-xs text-gray-600">{t.text}</p>
                    </div>
                  ))}
                </div>

                <Button onClick={() => setStep('confirming')} variant="primary" size="lg" className="w-full">
                  Lock Prices for 48 Hours
                </Button>
                <Button variant="ghost" size="sm" className="w-full mt-2">Maybe later</Button>
              </div>
            </Card>
          )}

          {/* Step: Confirming */}
          {step === 'confirming' && (
            <Card className="p-8 text-center animate-slide-in">
              <div className="text-5xl mb-3 animate-pulse">🔒</div>
              <p className="text-sm font-bold text-gray-700 mb-1">Confirming your lock...</p>
              <p className="text-xs text-gray-400">Securing prices with our protection system</p>
              <div className="w-full bg-gray-100 rounded-full h-1.5 mt-6">
                <div className="bg-green-500 h-1.5 rounded-full animate-pulse" style={{ width: '75%' }}></div>
              </div>
              {setTimeout(() => step === 'confirming' && setStep('confirmed'), 1500) && null}
              <Button onClick={() => setStep('confirmed')} variant="secondary" size="sm" className="mt-6">
                Skip animation →
              </Button>
            </Card>
          )}

          {/* Step: Confirmed */}
          {step === 'confirmed' && (
            <Card className="overflow-hidden animate-slide-in">
              {/* Success header */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 py-5 text-center">
                <div className="text-5xl mb-2">🔒</div>
                <h2 className="text-white font-bold text-xl">Prices Locked!</h2>
                <p className="text-green-100 text-sm mt-1">You've locked today's price for 48 hours.</p>
              </div>

              <div className="p-4">
                {/* Timer */}
                <div className="bg-green-50 rounded-xl p-3 mb-4 flex items-center justify-between border border-green-200">
                  <div>
                    <p className="text-xs font-bold text-green-800">Lock expires in</p>
                    <p className="text-xs text-green-600">Apr 18, 2026 at 9:41 AM</p>
                  </div>
                  <CountdownTimer timeStr="47h 59m" />
                </div>

                {/* Covered items */}
                <p className="text-xs font-bold text-gray-600 mb-2">Covered items:</p>
                <div className="space-y-1.5 mb-4">
                  {LOCKED_ITEMS.map(item => (
                    <div key={item.id} className="flex items-center gap-2 p-2 bg-white border border-green-200 rounded-xl">
                      <span>{item.icon}</span>
                      <span className="flex-1 text-xs font-semibold text-gray-700">{item.name}</span>
                      <PriceLockBadge active />
                      <span className="text-xs font-bold text-green-700">${item.lockedPrice}</span>
                    </div>
                  ))}
                </div>

                {/* Trust copy */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4 space-y-2">
                  {[
                    '"If the price drops, you automatically get the lower price."',
                    '"You\'re protected from price increases during this window."',
                    '"Your lock is confirmed and stored securely."',
                  ].map(msg => (
                    <p key={msg} className="text-xs text-blue-700 italic">{msg}</p>
                  ))}
                </div>

                <Button variant="primary" size="lg" className="w-full">Go to Cart →</Button>
                <Button variant="ghost" size="sm" className="w-full mt-2">Continue Shopping</Button>
              </div>
            </Card>
          )}
        </div>

        {/* Info panel */}
        <div className="flex-1 min-w-64 max-w-xs space-y-4">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Price Lock Promise</h3>
            <div className="space-y-3">
              {[
                { icon: '📌', title: 'Price frozen', desc: 'Today\'s price is your maximum — you won\'t pay more' },
                { icon: '📉', title: 'Drop benefit', desc: 'If price falls during the window, lower price is applied' },
                { icon: '⏱', title: '48-hour window', desc: 'Lock expires automatically; no manual cancel needed' },
                { icon: '🛒', title: 'Cart-safe', desc: 'Cart is unaffected — checkout at any time' },
              ].map(p => (
                <div key={p.icon} className="flex items-start gap-2.5">
                  <span className="text-lg">{p.icon}</span>
                  <div>
                    <p className="text-xs font-bold text-gray-700">{p.title}</p>
                    <p className="text-xs text-gray-500">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Confirmation Flow</h3>
            <ol className="space-y-2">
              {[
                { n: 1, label: 'User taps "Lock Price"', icon: '👆' },
                { n: 2, label: 'Review lock details', icon: '📋' },
                { n: 3, label: 'Confirm (single tap)', icon: '✅' },
                { n: 4, label: 'Server persists lock', icon: '💾' },
                { n: 5, label: 'Confirmation screen shown', icon: '🔒' },
                { n: 6, label: 'Timer starts in widget + cart', icon: '⏱' },
              ].map(s => (
                <li key={s.n} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-600 text-white text-xs flex items-center justify-center font-bold shrink-0">{s.n}</span>
                  <span className="text-sm">{s.icon}</span>
                  <span className="text-xs text-gray-600">{s.label}</span>
                </li>
              ))}
            </ol>
          </Card>

          <Card className="p-4 border-amber-200 bg-amber-50">
            <h3 className="text-xs font-bold text-amber-800 mb-2">⚠ Resilience Rule</h3>
            <p className="text-xs text-amber-700">Lock is NOT shown as confirmed unless server persistence succeeds. No false promise is ever displayed.</p>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
