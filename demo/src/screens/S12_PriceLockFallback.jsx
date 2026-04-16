import React, { useState } from 'react';
import { Badge, FallbackTag, PriceLockBadge, CountdownTimer, Card, Button, ScreenContainer } from '../components/shared.jsx';

const FALLBACK_STATES = [
  { id: 'unavailable', label: '🚫 Lock Unavailable', desc: 'Before lock attempt — service down' },
  { id: 'confirm_fail', label: '❌ Confirm Failure', desc: 'User taps Lock — server fails' },
  { id: 'sync_delay', label: '⏳ Sync Delay', desc: 'Existing lock status unverified' },
  { id: 'rules_fallback', label: '📋 Rules Fallback', desc: 'Policy-driven offer replaces AI offer' },
];

const CART_ITEMS = [
  { id: 1, name: 'Organic Whole Milk', icon: '🥛', price: 4.99, eligible: false, locked: false },
  { id: 2, name: 'Free Range Eggs', icon: '🥚', price: 5.49, eligible: false, locked: false },
  { id: 3, name: 'Sourdough Bread', icon: '🍞', price: 3.49, eligible: false, locked: false },
  { id: 4, name: 'Granola Bars 6pk', icon: '🍫', price: 7.99, eligible: false, locked: false },
];

function UnavailableState() {
  return (
    <div className="space-y-4">
      {/* System banner */}
      <div className="bg-red-50 border border-red-300 rounded-xl p-3 flex items-start gap-2">
        <span className="text-lg">🚫</span>
        <div>
          <p className="text-sm font-bold text-red-800">Price Lock is temporarily unavailable</p>
          <p className="text-xs text-red-700">Pricing service is unreachable. You can still check out at the current displayed price.</p>
        </div>
      </div>

      {/* Cart with degraded lock UI */}
      <div className="space-y-2">
        {CART_ITEMS.map(item => (
          <div key={item.id} className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl">
            <span className="text-xl">{item.icon}</span>
            <span className="flex-1 text-sm font-semibold text-gray-700">{item.name}</span>
            <span className="text-sm font-bold text-gray-700">${item.price}</span>
            <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-lg">
              <span className="text-xs text-gray-400">🔒</span>
              <span className="text-xs text-gray-400">Unavailable</span>
            </div>
          </div>
        ))}
      </div>

      {/* Informational messages */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 space-y-2">
        {[
          '"Your cart is ready, but price protection is temporarily unavailable."',
          '"You can still check out at the current displayed price."',
          '"Try again later for price protection."',
        ].map(msg => (
          <p key={msg} className="text-xs text-blue-700 italic">{msg}</p>
        ))}
      </div>

      <Button variant="primary" size="md" className="w-full">Checkout at Current Price →</Button>
    </div>
  );
}

function ConfirmFailState() {
  const [step, setStep] = useState('idle');

  return (
    <div className="space-y-4">
      {step === 'idle' && (
        <div>
          <p className="text-sm text-gray-600 mb-3">Tap "Lock Price" to simulate the failure:</p>
          <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-xl mb-3">
            <span className="text-xl">🥛</span>
            <div className="flex-1">
              <p className="text-sm font-semibold">Organic Whole Milk</p>
              <p className="text-xs text-gray-400">Eligible for price lock</p>
            </div>
            <span className="text-sm font-bold text-gray-700">$4.99</span>
            <Button onClick={() => setStep('trying')} variant="outline_green" size="sm">🔒 Lock Price</Button>
          </div>
        </div>
      )}

      {step === 'trying' && (
        <div className="text-center py-6">
          <div className="text-4xl mb-2 animate-pulse">⏳</div>
          <p className="text-sm font-semibold text-gray-700">Confirming lock...</p>
          {setTimeout(() => step === 'trying' && setStep('failed'), 1400) && null}
          <Button onClick={() => setStep('failed')} variant="ghost" size="xs" className="mt-3">Skip →</Button>
        </div>
      )}

      {step === 'failed' && (
        <div className="space-y-3">
          {/* Non-destructive error */}
          <div className="bg-red-50 border border-red-300 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">❌</span>
              <p className="text-sm font-bold text-red-700">We couldn't confirm your lock right now.</p>
            </div>
            <p className="text-xs text-red-600">The pricing service didn't respond. Your cart is untouched.</p>
          </div>

          {/* Cart still intact */}
          <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl">
            <span className="text-xl">🥛</span>
            <div className="flex-1">
              <p className="text-sm font-semibold">Organic Whole Milk</p>
              <p className="text-xs text-gray-400">Price lock was NOT confirmed</p>
            </div>
            <span className="text-sm font-bold text-gray-700">$4.99</span>
            {/* NO false lock badge shown */}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
            ⚠ No lock badge shown — lock is only displayed after server persistence is confirmed.
          </div>

          <div className="flex gap-2">
            <Button onClick={() => setStep('idle')} variant="outline_green" size="sm" className="flex-1">🔄 Retry</Button>
            <Button variant="primary" size="sm" className="flex-1">Checkout Anyway</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function SyncDelayState() {
  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-start gap-2">
        <span className="text-lg">⏳</span>
        <div>
          <p className="text-sm font-bold text-blue-800">Lock status is syncing...</p>
          <p className="text-xs text-blue-700">Showing last known state. Timer may not be fully accurate yet.</p>
        </div>
      </div>

      {[
        { name: 'Organic Whole Milk', icon: '🥛', state: 'syncing', lastKnown: '47h 22m' },
        { name: 'Free Range Eggs', icon: '🥚', state: 'verified', timeLeft: '36h 10m' },
        { name: 'Sourdough Bread', icon: '🍞', state: 'syncing', lastKnown: '24h 00m' },
      ].map(item => (
        <div key={item.name} className={`flex items-center gap-3 p-3 rounded-xl border ${
          item.state === 'syncing' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'
        }`}>
          <span className="text-xl">{item.icon}</span>
          <span className="flex-1 text-sm font-semibold text-gray-700">{item.name}</span>
          {item.state === 'verified' ? (
            <div className="flex items-center gap-1">
              <PriceLockBadge active />
              <CountdownTimer timeStr={item.timeLeft} small />
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <span className="text-xs text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">⏳ Syncing</span>
              <span className="text-xs text-gray-400">~{item.lastKnown}</span>
            </div>
          )}
        </div>
      ))}

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-1.5">
        {[
          '"Your lock status is syncing."',
          '"Showing last known lock state."',
          '"Timer accuracy will restore shortly."',
          '"Checkout is still available."',
        ].map(msg => (
          <p key={msg} className="text-xs text-amber-700 italic">{msg}</p>
        ))}
      </div>
    </div>
  );
}

function RulesFallbackState() {
  const [locked, setLocked] = useState([]);
  const STATIC_OFFERS = [
    { id: 1, name: 'Organic Whole Milk', icon: '🥛', price: 4.99, duration: '24h', type: 'static' },
    { id: 2, name: 'Free Range Eggs', icon: '🥚', price: 5.49, duration: '24h', type: 'static' },
    { id: 3, name: 'Sourdough Bread', icon: '🍞', price: 3.49, duration: '12h', type: 'static' },
  ];
  const lock = id => setLocked(prev => [...prev, id]);
  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
        <p className="text-sm font-bold text-blue-800 mb-1">📋 Rules-based lock offer active</p>
        <p className="text-xs text-blue-700">AI eligibility scoring is unavailable. Showing policy-approved lock durations for pre-qualified SKUs.</p>
      </div>
      <div className="space-y-2">
        {STATIC_OFFERS.map(item => (
          <div key={item.id} className={`flex items-center gap-3 p-3 rounded-xl border ${
            locked.includes(item.id) ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
          }`}>
            <span className="text-xl">{item.icon}</span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-700">{item.name}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">Fixed {item.duration} lock · ${item.price}</span>
                <FallbackTag label="Policy-driven" />
              </div>
            </div>
            {locked.includes(item.id) ? (
              <div className="flex items-center gap-1">
                <PriceLockBadge active />
                <span className="text-xs text-green-600">{item.duration}</span>
              </div>
            ) : (
              <Button onClick={() => lock(item.id)} variant="outline_green" size="xs">Lock {item.duration}</Button>
            )}
          </div>
        ))}
      </div>
      {/* Basket-level generic */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-700">Lock entire basket</p>
          <p className="text-xs text-gray-400">Generic 24h offer — policy-approved</p>
        </div>
        <Button variant="primary" size="sm">Lock Basket 24h</Button>
      </div>
    </div>
  );
}

const PANELS = {
  unavailable: UnavailableState,
  confirm_fail: ConfirmFailState,
  sync_delay: SyncDelayState,
  rules_fallback: RulesFallbackState,
};

export default function PriceLockFallback() {
  const [active, setActive] = useState('unavailable');
  const Panel = PANELS[active];

  return (
    <ScreenContainer
      title="Screen 12: Price Lock Layer Fallback"
      subtitle="When pricing service fails — cart stays usable, no false lock badges, graceful degradation"
      badge={{ label: 'Resilience Layer', color: 'amber' }}
    >
      {/* Outage banner */}
      <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-4 mb-6 flex items-start gap-3">
        <span className="text-2xl">🚨</span>
        <div>
          <p className="text-base font-bold text-red-800">Price Lock Service — Degraded</p>
          <p className="text-sm text-red-700">Pricing service outage / eligibility API failure detected. Cart remains fully functional.</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            <Badge color="red">Price lock: degraded</Badge>
            <Badge color="amber">Rules-based fallback available</Badge>
            <Badge color="green">Cart + checkout: operational</Badge>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-6 items-start">
        {/* State tabs */}
        <div className="w-full flex gap-2 flex-wrap">
          {FALLBACK_STATES.map(s => (
            <Button key={s.id} variant={active === s.id ? 'amber' : 'secondary'} size="sm" onClick={() => setActive(s.id)}>
              {s.label}
            </Button>
          ))}
        </div>

        {/* Panel */}
        <div className="flex-1 min-w-80 max-w-lg">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">{FALLBACK_STATES.find(s => s.id === active)?.label.split(' ')[0]}</span>
              <div>
                <h3 className="text-sm font-bold text-gray-800">{FALLBACK_STATES.find(s => s.id === active)?.label}</h3>
                <p className="text-xs text-gray-500">{FALLBACK_STATES.find(s => s.id === active)?.desc}</p>
              </div>
            </div>
            <Panel />
          </Card>
        </div>

        {/* Rules */}
        <div className="flex-1 min-w-60 max-w-xs space-y-4">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Resilience Rules</h3>
            <div className="space-y-2.5">
              {[
                { icon: '🛒', rule: 'Cart always usable', detail: 'Checkout never blocked' },
                { icon: '✅', rule: 'Existing locks preserved', detail: 'If already persisted' },
                { icon: '🚫', rule: 'No false lock badge', detail: 'Lock only shown if confirmed' },
                { icon: '📋', rule: 'Rules fallback', detail: 'Static policy if AI down' },
                { icon: '🤝', rule: 'Honest messaging', detail: 'No misleading promises' },
                { icon: '🔄', rule: 'Retry on recovery', detail: 'CTA reappears automatically' },
              ].map(r => (
                <div key={r.rule} className="flex items-start gap-2">
                  <span>{r.icon}</span>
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
                '"Price Lock is temporarily unavailable."',
                '"You can still check out at the current price."',
                '"We couldn\'t confirm your lock right now."',
                '"Your previous lock is still being verified."',
                '"Checkout is still available at the current price."',
              ].map(msg => (
                <div key={msg} className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs text-amber-800 italic">
                  {msg}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </ScreenContainer>
  );
}
