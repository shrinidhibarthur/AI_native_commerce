import React, { useState } from 'react';
import { Badge, Card, ScreenContainer } from '../components/shared.jsx';
import { kpiData } from '../data/mockData.js';

function KPICard({ label, value, trend, color }) {
  const isPositive = trend.startsWith('+');
  const isNegative = trend.startsWith('-');
  const trendGood = (color === 'red' || color === 'amber') ? isNegative : isPositive;

  const colorStyles = {
    green: 'border-green-200 bg-gradient-to-br from-green-50 to-white',
    blue: 'border-blue-200 bg-gradient-to-br from-blue-50 to-white',
    amber: 'border-amber-200 bg-gradient-to-br from-amber-50 to-white',
    red: 'border-red-200 bg-gradient-to-br from-red-50 to-white',
    purple: 'border-purple-200 bg-gradient-to-br from-purple-50 to-white',
  };
  const valueColors = {
    green: 'text-green-700',
    blue: 'text-blue-700',
    amber: 'text-amber-700',
    red: 'text-red-700',
    purple: 'text-purple-700',
  };

  return (
    <div className={`border rounded-2xl p-4 ${colorStyles[color]}`}>
      <p className="text-xs font-semibold text-gray-500 mb-2 leading-tight">{label}</p>
      <p className={`text-2xl font-bold mb-1 ${valueColors[color]}`}>{value}</p>
      <div className={`flex items-center gap-1 text-xs font-semibold ${trendGood ? 'text-green-600' : 'text-red-500'}`}>
        <span>{trendGood ? '↑' : '↓'}</span>
        <span>{trend} vs. pre-launch</span>
      </div>
    </div>
  );
}

function MiniBar({ label, value, max = 100, color = 'green' }) {
  const pct = typeof value === 'string' ? parseFloat(value) : value;
  const barColors = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
  };
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-600 w-44 shrink-0 truncate">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-2">
        <div className={`${barColors[color]} h-2 rounded-full transition-all`} style={{ width: `${Math.min(pct, 100)}%` }}></div>
      </div>
      <span className={`text-xs font-bold w-10 text-right ${
        color === 'green' ? 'text-green-700' : color === 'blue' ? 'text-blue-700' : color === 'amber' ? 'text-amber-700' : 'text-red-700'
      }`}>{value}</span>
    </div>
  );
}

export default function KPIDashboard() {
  const [view, setView] = useState('grid');

  const allKPIs = [
    ...kpiData.engagement.map(k => ({ ...k, group: 'Engagement', groupColor: 'green' })),
    ...kpiData.commerce.map(k => ({ ...k, group: 'Commerce', groupColor: 'blue' })),
    ...kpiData.resilience.map(k => ({ ...k, group: 'Resilience', groupColor: 'amber' })),
  ];

  return (
    <ScreenContainer
      title="Screen 14: KPI Dashboard"
      subtitle="Demo metrics — engagement, commerce impact, and resilience health"
      badge={{ label: 'Analytics', color: 'purple' }}
    >
      {/* View toggle */}
      <div className="flex gap-2 mb-6">
        <button onClick={() => setView('grid')}
          className={`text-sm px-3 py-1.5 rounded-lg font-semibold ${view === 'grid' ? 'bg-green-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
          Grid View
        </button>
        <button onClick={() => setView('bars')}
          className={`text-sm px-3 py-1.5 rounded-lg font-semibold ${view === 'bars' ? 'bg-green-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>
          Bar Chart View
        </button>
      </div>

      {view === 'grid' && (
        <div className="space-y-6">
          {/* Engagement */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <h3 className="text-base font-bold text-green-700">Widget Engagement</h3>
              <Badge color="green">6 metrics</Badge>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {kpiData.engagement.map(k => <KPICard key={k.label} {...k} />)}
            </div>
          </div>

          {/* Commerce */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <h3 className="text-base font-bold text-blue-700">Commerce Impact</h3>
              <Badge color="blue">5 metrics</Badge>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {kpiData.commerce.map(k => <KPICard key={k.label} {...k} />)}
            </div>
          </div>

          {/* Resilience */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <h3 className="text-base font-bold text-amber-700">Resilience Health</h3>
              <Badge color="amber">4 metrics</Badge>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {kpiData.resilience.map(k => <KPICard key={k.label} {...k} />)}
            </div>
          </div>
        </div>
      )}

      {view === 'bars' && (
        <div className="flex flex-wrap gap-6">
          <div className="flex-1 min-w-80 space-y-4">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">📱</span>
                <h3 className="text-sm font-bold text-green-700">Widget Engagement</h3>
              </div>
              <div className="space-y-3">
                {kpiData.engagement.map(k => (
                  <MiniBar key={k.label} label={k.label} value={k.value} color="green" />
                ))}
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">🛒</span>
                <h3 className="text-sm font-bold text-blue-700">Commerce Impact</h3>
              </div>
              <div className="space-y-3">
                {kpiData.commerce.map(k => (
                  <MiniBar key={k.label} label={k.label} value={k.value} color="blue" />
                ))}
              </div>
            </Card>
          </div>
          <div className="flex-1 min-w-80 space-y-4">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">🛡️</span>
                <h3 className="text-sm font-bold text-amber-700">Resilience Health</h3>
              </div>
              <div className="space-y-3">
                {kpiData.resilience.map(k => (
                  <MiniBar key={k.label} label={k.label} value={k.value}
                    color={k.label.includes('failure') || k.label.includes('Fallback') ? 'red' : 'green'} />
                ))}
              </div>
            </Card>
            {/* Summary callouts */}
            <Card className="p-4 border-green-200 bg-green-50">
              <h3 className="text-sm font-bold text-green-800 mb-3">Key Business Impact</h3>
              <div className="space-y-2.5">
                {[
                  { icon: '🎯', label: 'Intent Capture Rate', value: '68%', note: 'Customers captured outside session' },
                  { icon: '🔒', label: 'Price Lock Adoption', value: '38%', note: 'Reduced purchase hesitation' },
                  { icon: '🛒', label: 'Cart Abandonment Reduction', value: '22%', note: 'Lock drives checkout commitment' },
                  { icon: '⬆️', label: 'Conversion Lift', value: '17%', note: 'vs. no-widget baseline' },
                  { icon: '💚', label: 'Recovery Success Rate', value: '99.1%', note: 'Resilience delivering trust' },
                ].map(s => (
                  <div key={s.label} className="flex items-center gap-3">
                    <span className="text-lg">{s.icon}</span>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-green-800">{s.label}</p>
                      <p className="text-xs text-green-600">{s.note}</p>
                    </div>
                    <span className="text-lg font-bold text-green-700">{s.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Story summary at bottom */}
      <Card className="p-6 mt-6 border-green-200 bg-gradient-to-r from-green-50 to-blue-50">
        <h2 className="text-lg font-bold text-gray-800 mb-3">Product Story: Smart Intent + Price Lock</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: '📱',
              title: 'Widget-First Capture',
              desc: '43% of carts pre-built before the customer opens the app. Intent is captured at the moment of need, not just at checkout.',
              color: 'green',
            },
            {
              icon: '🔒',
              title: 'Price Lock Drives Conversion',
              desc: '38% lock adoption, 22% abandonment reduction, 17% conversion lift. Price certainty removes purchase hesitation.',
              color: 'blue',
            },
            {
              icon: '🛡️',
              title: 'Resilience Builds Trust',
              desc: '99.1% recovery success rate. No customer input lost during outages. Transparent fallbacks preserve brand trust.',
              color: 'amber',
            },
          ].map(s => (
            <div key={s.title} className="flex items-start gap-3">
              <div className={`text-3xl w-12 h-12 flex items-center justify-center rounded-xl bg-white border ${
                s.color === 'green' ? 'border-green-200' : s.color === 'blue' ? 'border-blue-200' : 'border-amber-200'
              } shrink-0`}>
                {s.icon}
              </div>
              <div>
                <h3 className={`text-sm font-bold mb-1 ${
                  s.color === 'green' ? 'text-green-800' : s.color === 'blue' ? 'text-blue-800' : 'text-amber-800'
                }`}>{s.title}</h3>
                <p className="text-xs text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </ScreenContainer>
  );
}
