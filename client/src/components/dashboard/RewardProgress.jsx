import { TIER_CONFIG } from '../../utils/constants';

const RewardProgress = ({ totalPoints, tier, tierProgress }) => {
  const tierOrder = ['Bronze', 'Silver', 'Gold', 'Platinum'];

  return (
    <div className="glass rounded-xl border border-white/10 p-5">
      <h3 className="text-lg font-semibold text-white mb-4">Tier Progress</h3>

      {/* Current Tier */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-14 h-14 rounded-full tier-bg-${tier?.toLowerCase()} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
          {tier?.[0]}
        </div>
        <div>
          <p className={`text-lg font-bold tier-${tier?.toLowerCase()}`}>{tier}</p>
          <p className="text-sm text-slate-400">{totalPoints?.toLocaleString('en-IN')} total points</p>
        </div>
      </div>

      {/* Progress Bar */}
      {tierProgress?.nextTier ? (
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>{tier}</span>
            <span>{tierProgress.nextTier}</span>
          </div>
          <div className="h-3 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full gradient-primary transition-all duration-1000 ease-out"
              style={{ width: `${Math.min(100, tierProgress.progress)}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2 text-center">
            {tierProgress.pointsNeeded?.toLocaleString('en-IN')} points to {tierProgress.nextTier}
          </p>
        </div>
      ) : (
        <div className="text-center py-2">
          <p className="text-sm text-emerald-400 font-medium">🏆 Maximum tier reached!</p>
        </div>
      )}

      {/* Tier legend */}
      <div className="mt-5 grid grid-cols-4 gap-2">
        {tierOrder.map(t => (
          <div
            key={t}
            className={`text-center p-2 rounded-lg ${
              t === tier ? 'bg-white/10 border border-white/20' : 'bg-white/[0.02]'
            }`}
          >
            <div className={`text-xs font-semibold tier-${t.toLowerCase()}`}>{t}</div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              {TIER_CONFIG[t].min}+
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RewardProgress;
