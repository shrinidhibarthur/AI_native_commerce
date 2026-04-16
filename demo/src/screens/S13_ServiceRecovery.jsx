import React, { useState } from 'react';
import { Badge, AITag, FallbackTag, PriceLockBadge, CountdownTimer, Card, Button, ScreenContainer } from '../components/shared.jsx';

const MANUAL_ITEMS = [
  { id: 1, raw: 'milk', enhanced: 'Organic Whole Milk 1gal', icon: '🥛', confidence: 'High', priceLock: { eligible: true, price: 4.99 } },
  { id: 2, raw: 'eggs', enhanced: 'Free Range Large Eggs 12ct', icon: '🥚', confidence: 'High', priceLock: { eligible: true, price: 5.49 } },
  { id: 3, raw: 'snacks for kids', enhanced: 'Granola Bars + Fruit Snacks + Crackers', icon: '🍫', confidence: 'Medium', priceLock: { eligible: false } },
];

export default function ServiceRecovery() {
  const [intentPhase, setIntentPhase] = useState('degraded'); // degraded | recovering | recovered
  const [priceLockPhase, setPriceLockPhase] = useState('degraded'); // degraded | recovering | recovered
  const [upgradedItems, setUpgradedItems] = useState([]);
  const [confirmedItems, setConfirmedItems] = useState([]);

  const recoverIntent = () => {
    setIntentPhase('recovering');
    setTimeout(() => {
      setIntentPhase('recovered');
      setUpgradedItems(MANUAL_ITEMS.map(i => i.id));
    }, 2000);
  };

  const recoverPriceLock = () => {
    setPriceLockPhase('recovering');
    setTimeout(() => setPriceLockPhase('recovered'), 1800);
  };

  const confirmItem = id => setConfirmedItems(prev => [...prev, id]);

  return (
    <ScreenContainer
      title="Screen 13: Service Recovery"
      subtitle="After outage — AI and Price Lock services restored, manual items reprocessed"
      badge={{ label: 'Resilience Layer', color: 'green' }}
    >
      {/* Recovery status dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Intent layer status */}
        <Card className={`p-4 border-2 ${
          intentPhase === 'recovered' ? 'border-green-400 bg-green-50' :
          intentPhase === 'recovering' ? 'border-blue-300 bg-blue-50' :
          'border-amber-300 bg-amber-50'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">{intentPhase === 'recovered' ? '✅' : intentPhase === 'recovering' ? '⏳' : '⚠️'}</span>
              <span className="text-sm font-bold text-gray-800">Intent AI Layer</span>
            </div>
            <Badge color={intentPhase === 'recovered' ? 'green' : intentPhase === 'recovering' ? 'blue' : 'amber'}>
              {intentPhase === 'recovered' ? 'Online' : intentPhase === 'recovering' ? 'Restoring' : 'Degraded'}
            </Badge>
          </div>
          <p className="text-xs text-gray-600 mb-3">
            {intentPhase === 'recovered'
              ? 'All AI features restored. Manual queue items are being upgraded.'
              : intentPhase === 'recovering'
              ? 'Reconnecting to inference service...'
              : '3 items in manual queue awaiting AI enhancement'}
          </p>
          {intentPhase === 'degraded' && (
            <Button onClick={recoverIntent} variant="primary" size="sm" className="w-full">
              ▶ Simulate Recovery
            </Button>
          )}
          {intentPhase === 'recovering' && (
            <div className="w-full bg-white rounded-full h-1.5">
              <div className="bg-blue-500 h-1.5 rounded-full animate-pulse" style={{ width: '65%' }}></div>
            </div>
          )}
          {intentPhase === 'recovered' && (
            <div className="flex items-center gap-2">
              <AITag label="Now enhanced by AI" />
              <span className="text-xs text-green-600">{MANUAL_ITEMS.length} items upgraded</span>
            </div>
          )}
        </Card>

        {/* Price lock status */}
        <Card className={`p-4 border-2 ${
          priceLockPhase === 'recovered' ? 'border-green-400 bg-green-50' :
          priceLockPhase === 'recovering' ? 'border-blue-300 bg-blue-50' :
          'border-red-300 bg-red-50'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">{priceLockPhase === 'recovered' ? '🔒' : priceLockPhase === 'recovering' ? '⏳' : '🚫'}</span>
              <span className="text-sm font-bold text-gray-800">Price Lock Service</span>
            </div>
            <Badge color={priceLockPhase === 'recovered' ? 'green' : priceLockPhase === 'recovering' ? 'blue' : 'red'}>
              {priceLockPhase === 'recovered' ? 'Online' : priceLockPhase === 'recovering' ? 'Restoring' : 'Down'}
            </Badge>
          </div>
          <p className="text-xs text-gray-600 mb-3">
            {priceLockPhase === 'recovered'
              ? 'Eligible items refreshed. Lock CTA restored. Timers resynced.'
              : priceLockPhase === 'recovering'
              ? 'Reconnecting to pricing service...'
              : 'Price lock unavailable. Existing confirmed locks preserved.'}
          </p>
          {priceLockPhase === 'degraded' && (
            <Button onClick={recoverPriceLock} variant="primary" size="sm" className="w-full">
              ▶ Simulate Recovery
            </Button>
          )}
          {priceLockPhase === 'recovering' && (
            <div className="w-full bg-white rounded-full h-1.5">
              <div className="bg-blue-500 h-1.5 rounded-full animate-pulse" style={{ width: '80%' }}></div>
            </div>
          )}
          {priceLockPhase === 'recovered' && (
            <div className="flex items-center gap-2">
              <Badge color="green">Lock CTA restored</Badge>
              <span className="text-xs text-green-600">Timers resynced</span>
            </div>
          )}
        </Card>
      </div>

      <div className="flex flex-wrap gap-6 items-start">

        {/* Intent queue recovery */}
        <div className="flex-1 min-w-80 max-w-md">
          <Card className="overflow-hidden">
            <div className={`px-4 py-3 flex items-center justify-between ${
              intentPhase === 'recovered' ? 'bg-green-600' : intentPhase === 'recovering' ? 'bg-blue-500' : 'bg-amber-500'
            }`}>
              <div className="flex items-center gap-2">
                <span className="text-lg">📋</span>
                <span className="text-white font-bold text-sm">Intent Queue Recovery</span>
              </div>
              <Badge color="green" size="xs">{MANUAL_ITEMS.length} items</Badge>
            </div>

            <div className="p-3 space-y-2">
              {MANUAL_ITEMS.map(item => {
                const isUpgraded = upgradedItems.includes(item.id);
                const isConfirmed = confirmedItems.includes(item.id);
                return (
                  <div key={item.id} className={`border rounded-xl p-3 transition-all ${
                    isConfirmed ? 'bg-green-50 border-green-200' :
                    isUpgraded ? 'bg-purple-50 border-purple-200' :
                    'bg-amber-50 border-amber-200'
                  }`}>
                    <div className="flex items-start gap-2.5">
                      <span className="text-xl">{item.icon}</span>
                      <div className="flex-1 min-w-0">
                        {isUpgraded ? (
                          <>
                            <div className="flex items-center gap-1 mb-1">
                              <AITag label="Now enhanced by AI" />
                            </div>
                            <p className="text-sm font-semibold text-gray-800">{item.enhanced}</p>
                            <p className="text-xs text-gray-400 italic">was: "{item.raw}"</p>
                            <div className="flex items-center gap-1 mt-1">
                              <span className="text-xs text-green-600 font-semibold">✓ AI confidence: {item.confidence}</span>
                            </div>
                          </>
                        ) : (
                          <>
                            <FallbackTag label="Saved manually" />
                            <p className="text-sm font-semibold text-gray-700 mt-1">"{item.raw}"</p>
                            <p className="text-xs text-gray-400">Awaiting AI enhancement</p>
                          </>
                        )}
                      </div>
                      <div className="shrink-0">
                        {isConfirmed ? (
                          <Badge color="green" size="xs">✓ Confirmed</Badge>
                        ) : isUpgraded ? (
                          <Button onClick={() => confirmItem(item.id)} variant="primary" size="xs">
                            ✓ Confirm
                          </Button>
                        ) : (
                          <Badge color="amber" size="xs">Needs Review</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Price lock recovery */}
        <div className="flex-1 min-w-80 max-w-md">
          <Card className="overflow-hidden">
            <div className={`px-4 py-3 flex items-center justify-between ${
              priceLockPhase === 'recovered' ? 'bg-green-600' : priceLockPhase === 'recovering' ? 'bg-blue-500' : 'bg-red-500'
            }`}>
              <div className="flex items-center gap-2">
                <span className="text-lg">🔒</span>
                <span className="text-white font-bold text-sm">Price Lock Recovery</span>
              </div>
              <Badge color={priceLockPhase === 'recovered' ? 'green' : 'amber'} size="xs">
                {priceLockPhase === 'recovered' ? 'Refreshed' : 'Restoring'}
              </Badge>
            </div>

            <div className="p-3 space-y-2">
              {MANUAL_ITEMS.map(item => (
                <div key={item.id} className={`border rounded-xl p-3 ${
                  priceLockPhase === 'recovered' && item.priceLock.eligible
                    ? 'bg-green-50 border-green-200'
                    : priceLockPhase === 'degraded' && item.priceLock.eligible
                    ? 'bg-red-50 border-red-200'
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{item.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-700">{item.enhanced}</p>
                      {item.priceLock.price && (
                        <p className="text-xs text-gray-400">${item.priceLock.price}</p>
                      )}
                    </div>
                    <div>
                      {!item.priceLock.eligible ? (
                        <span className="text-xs text-gray-400">Not eligible</span>
                      ) : priceLockPhase === 'degraded' ? (
                        <span className="text-xs text-red-500 bg-red-100 px-2 py-0.5 rounded-full">🔒 Unavailable</span>
                      ) : priceLockPhase === 'recovering' ? (
                        <span className="text-xs text-blue-500 bg-blue-100 px-2 py-0.5 rounded-full">⏳ Syncing</span>
                      ) : (
                        <Button variant="outline_green" size="xs">🔒 Lock Price</Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {priceLockPhase === 'recovered' && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                  <p className="text-xs font-semibold text-green-800 mb-1">✅ Price protection is available again</p>
                  <p className="text-xs text-green-700">Eligible items refreshed. Lock CTA reappeared. Timers resynced.</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Recovery messages */}
        <div className="flex-1 min-w-60 max-w-xs space-y-4">
          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Recovery Messages</h3>
            <div className="space-y-2">
              {[
                { label: 'Intent', msg: '"Smart suggestions are back."', color: 'green' },
                { label: 'Intent', msg: '"We updated your saved items with better matches."', color: 'green' },
                { label: 'Price Lock', msg: '"Price protection is available again."', color: 'green' },
                { label: 'Price Lock', msg: '"Your lock status has been verified."', color: 'green' },
              ].map(m => (
                <div key={m.msg}>
                  <Badge color={m.color} size="xs">{m.label}</Badge>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-2 mt-1 text-xs text-green-800 italic">
                    {m.msg}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Recovery Sequence</h3>
            <ol className="space-y-2">
              {[
                { n: 1, label: 'Service health check passes', icon: '🩺' },
                { n: 2, label: 'Manual queue reprocessed by AI', icon: '🔄' },
                { n: 3, label: '"Now enhanced by AI" labels shown', icon: '✦' },
                { n: 4, label: 'User prompted to confirm upgrades', icon: '✅' },
                { n: 5, label: 'Price lock CTA reappears', icon: '🔒' },
                { n: 6, label: 'Timers and savings resynced', icon: '⏱' },
              ].map(s => (
                <li key={s.n} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-600 text-white text-xs flex items-center justify-center font-bold shrink-0">{s.n}</span>
                  <span className="text-sm">{s.icon}</span>
                  <span className="text-xs text-gray-600">{s.label}</span>
                </li>
              ))}
            </ol>
          </Card>

          <div className="flex gap-2">
            <Button onClick={() => { setIntentPhase('degraded'); setPriceLockPhase('degraded'); setUpgradedItems([]); setConfirmedItems([]); }}
              variant="secondary" size="sm" className="flex-1">
              Reset Demo
            </Button>
          </div>
        </div>
      </div>
    </ScreenContainer>
  );
}
