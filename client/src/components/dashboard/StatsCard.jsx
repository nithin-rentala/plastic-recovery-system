import { useState, useEffect } from 'react';

const StatsCard = ({ icon, label, value, suffix = '', color = 'emerald', delay = 0 }) => {
  const [displayValue, setDisplayValue] = useState(0);

  // Animate count up
  useEffect(() => {
    if (typeof value !== 'number') {
      setDisplayValue(value);
      return;
    }

    const duration = 1500;
    const steps = 40;
    const stepValue = value / steps;
    let current = 0;
    let step = 0;

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        step++;
        current = Math.min(stepValue * step, value);
        setDisplayValue(
          value >= 1000
            ? Math.round(current).toLocaleString('en-IN')
            : Math.round(current * 100) / 100
        );
        if (step >= steps) {
          clearInterval(interval);
          setDisplayValue(
            value >= 1000
              ? Math.round(value).toLocaleString('en-IN')
              : Math.round(value * 100) / 100
          );
        }
      }, duration / steps);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  const colorMap = {
    emerald: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/20 text-emerald-400',
    blue: 'from-blue-500/20 to-blue-600/5 border-blue-500/20 text-blue-400',
    purple: 'from-purple-500/20 to-purple-600/5 border-purple-500/20 text-purple-400',
    amber: 'from-amber-500/20 to-amber-600/5 border-amber-500/20 text-amber-400',
    pink: 'from-pink-500/20 to-pink-600/5 border-pink-500/20 text-pink-400',
    red: 'from-red-500/20 to-red-600/5 border-red-500/20 text-red-400',
  };

  const iconColorMap = {
    emerald: 'bg-emerald-500/15 text-emerald-400',
    blue: 'bg-blue-500/15 text-blue-400',
    purple: 'bg-purple-500/15 text-purple-400',
    amber: 'bg-amber-500/15 text-amber-400',
    pink: 'bg-pink-500/15 text-pink-400',
    red: 'bg-red-500/15 text-red-400',
  };

  return (
    <div className={`rounded-xl border bg-gradient-to-br ${colorMap[color]} p-5 hover-lift`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 mb-1">{label}</p>
          <p className="text-2xl font-bold text-white">
            {displayValue}{suffix}
          </p>
        </div>
        <div className={`p-2.5 rounded-lg ${iconColorMap[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
