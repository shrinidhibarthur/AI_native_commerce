import React from 'react';

export function Badge({ children, color = 'gray', size = 'sm' }) {
  const colors = {
    green: 'bg-green-100 text-green-800 border-green-200',
    blue: 'bg-blue-100 text-blue-800 border-blue-200',
    amber: 'bg-amber-100 text-amber-800 border-amber-200',
    red: 'bg-red-100 text-red-800 border-red-200',
    purple: 'bg-purple-100 text-purple-800 border-purple-200',
    gray: 'bg-gray-100 text-gray-700 border-gray-200',
    teal: 'bg-teal-100 text-teal-800 border-teal-200',
    orange: 'bg-orange-100 text-orange-800 border-orange-200',
  };
  const sizes = {
    xs: 'text-xs px-1.5 py-0.5',
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border font-medium ${colors[color]} ${sizes[size]}`}>
      {children}
    </span>
  );
}

export function ConfidenceBadge({ level }) {
  if (level === 'High') return <Badge color="green" size="xs">✦ High</Badge>;
  if (level === 'Medium') return <Badge color="amber" size="xs">◈ Medium</Badge>;
  return <Badge color="gray" size="xs">Low</Badge>;
}

export function AITag({ label }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 font-medium">
      <span className="text-purple-500">✦</span> {label}
    </span>
  );
}

export function FallbackTag({ label }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-medium">
      <span>⚠</span> {label}
    </span>
  );
}

export function PriceLockBadge({ active = false }) {
  if (active) {
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-green-600 text-white font-semibold">
        🔒 Price Protected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-200 font-medium">
      🔓 Lock Available
    </span>
  );
}

export function StatusBar({ status }) {
  const states = {
    ai_down: { color: 'bg-amber-50 border-amber-200 text-amber-700', icon: '⚠', message: 'AI suggestions temporarily unavailable' },
    price_syncing: { color: 'bg-blue-50 border-blue-200 text-blue-700', icon: '↻', message: 'Price lock status syncing...' },
    recovered: { color: 'bg-green-50 border-green-200 text-green-700', icon: '✓', message: 'Smart suggestions are back' },
    price_recovered: { color: 'bg-green-50 border-green-200 text-green-700', icon: '✓', message: 'Price protection available again' },
    price_down: { color: 'bg-red-50 border-red-200 text-red-700', icon: '✕', message: 'Price Lock is temporarily unavailable' },
  };
  const s = states[status] || states.ai_down;
  return (
    <div className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border ${s.color} font-medium`}>
      <span>{s.icon}</span> {s.message}
    </div>
  );
}

export function CountdownTimer({ timeStr, small = false }) {
  return (
    <div className={`flex items-center gap-1 font-mono font-semibold text-green-700 ${small ? 'text-xs' : 'text-sm'}`}>
      <span className="text-green-500">⏱</span>
      {timeStr}
    </div>
  );
}

export function SectionTitle({ children }) {
  return (
    <h2 className="text-lg font-bold text-gray-800 mb-4">{children}</h2>
  );
}

export function Card({ children, className = '', onClick }) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-gray-100 ${className} ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export function Button({ children, variant = 'primary', size = 'md', onClick, disabled = false, className = '' }) {
  const variants = {
    primary: 'bg-green-600 hover:bg-green-700 text-white shadow-sm',
    secondary: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 shadow-sm',
    ghost: 'text-gray-500 hover:text-gray-700 hover:bg-gray-100',
    danger: 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200',
    amber: 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm',
    blue: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm',
    outline_green: 'border-2 border-green-600 text-green-700 hover:bg-green-50',
  };
  const sizes = {
    xs: 'text-xs px-2.5 py-1',
    sm: 'text-sm px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-5 py-2.5',
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold transition-colors ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-40 cursor-not-allowed' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function PhoneFrame({ children, title, subtitle }) {
  return (
    <div className="flex flex-col items-center">
      {(title || subtitle) && (
        <div className="mb-4 text-center">
          {title && <h3 className="text-base font-bold text-gray-700">{title}</h3>}
          {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
      )}
      <div className="relative bg-gray-900 rounded-[40px] p-2 shadow-2xl w-72">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-2xl z-10 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-gray-700"></div>
        </div>
        <div className="bg-gray-50 rounded-[32px] overflow-hidden min-h-[540px] relative">
          {children}
        </div>
      </div>
    </div>
  );
}

export function ScreenContainer({ children, title, subtitle, badge }) {
  return (
    <div className="animate-slide-in">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {badge && <Badge color={badge.color || 'green'}>{badge.label}</Badge>}
        </div>
        {subtitle && <p className="text-gray-500 text-sm">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function PriceDropCard({ original, current, savings, product }) {
  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-3">
      <div className="text-2xl">📉</div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-green-800">Price dropped on {product}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-green-700">${current.toFixed(2)}</span>
          <span className="text-xs text-gray-400 line-through">${original.toFixed(2)}</span>
        </div>
      </div>
      <div className="text-right">
        <Badge color="green" size="xs">Saved ${savings.toFixed(2)}</Badge>
      </div>
    </div>
  );
}
