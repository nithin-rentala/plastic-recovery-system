import { useState, useEffect } from 'react';
import API from '../api/axios';
import Loading from '../components/common/Loading';
import { getInitials } from '../utils/helpers';
import { FiAward, FiStar, FiTrendingUp } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUserRank, setCurrentUserRank] = useState(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await API.get('/rewards/leaderboard');
        setLeaderboard(res.data.leaderboard);

        // Find current user rank (if authenticated)
        const userStr = localStorage.getItem('ecotrade_user');
        if (userStr) {
          const user = JSON.parse(userStr);
          const idx = res.data.leaderboard.findIndex(u => u.id === user.id);
          if (idx !== -1) setCurrentUserRank(idx + 1);
        }
      } catch (error) {
        toast.error('Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) return <Loading />;

  // Separate top 3
  const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Global Leaderboard</h1>
        <p className="text-slate-400">Top contributors making a real impact on our planet</p>
      </div>

      {/* Top 3 Podium */}
      {top3.length > 0 && (
        <div className="flex items-end justify-center gap-2 sm:gap-6 mb-12 h-64 mt-12">
          {/* Rank 2 */}
          {top3[1] && (
            <div className="flex flex-col items-center animate-fade-in-up delay-100 relative">
              <div className="absolute -top-12 text-2xl">🥈</div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-slate-300 bg-slate-800 flex items-center justify-center text-white text-xl font-bold z-10 mb-[-20px] shadow-lg">
                {top3[1].avatar ? <img src={top3[1].avatar} className="w-full h-full rounded-full object-cover" /> : getInitials(top3[1].name)}
              </div>
              <div className="w-24 sm:w-32 h-32 bg-gradient-to-t from-slate-400/20 to-slate-400/5 rounded-t-lg border-t border-l border-r border-white/10 flex flex-col items-center justify-end pb-4 tooltip-container cursor-default">
                <span className="text-sm font-semibold text-white whitespace-nowrap px-2 overflow-hidden text-ellipsis w-full text-center">{top3[1].name.split(' ')[0]}</span>
                <span className="text-xs text-slate-400">{top3[1].totalPoints} pts</span>
              </div>
            </div>
          )}

          {/* Rank 1 */}
          {top3[0] && (
            <div className="flex flex-col items-center animate-fade-in-up relative">
              <div className="absolute -top-14 text-4xl animate-bounce">👑</div>
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-amber-400 bg-slate-800 flex items-center justify-center text-white text-2xl font-bold z-10 mb-[-24px] shadow-lg shadow-amber-500/25">
                {top3[0].avatar ? <img src={top3[0].avatar} className="w-full h-full rounded-full object-cover" /> : getInitials(top3[0].name)}
              </div>
              <div className="w-28 sm:w-36 h-40 bg-gradient-to-t from-amber-500/30 to-amber-500/5 rounded-t-lg border-t border-l border-r border-amber-500/20 flex flex-col items-center justify-end pb-4 cursor-default">
                <span className="font-bold text-amber-400 whitespace-nowrap px-2 overflow-hidden text-ellipsis w-full text-center">{top3[0].name.split(' ')[0]}</span>
                <span className="text-sm font-medium text-white">{top3[0].totalPoints} pts</span>
              </div>
            </div>
          )}

          {/* Rank 3 */}
          {top3[2] && (
            <div className="flex flex-col items-center animate-fade-in-up delay-200 relative">
              <div className="absolute -top-12 text-2xl">🥉</div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-amber-700 bg-slate-800 flex items-center justify-center text-white text-xl font-bold z-10 mb-[-20px] shadow-lg">
                {top3[2].avatar ? <img src={top3[2].avatar} className="w-full h-full rounded-full object-cover" /> : getInitials(top3[2].name)}
              </div>
              <div className="w-24 sm:w-32 h-24 bg-gradient-to-t from-amber-700/30 to-amber-700/5 rounded-t-lg border-t border-l border-r border-amber-700/20 flex flex-col items-center justify-end pb-4 cursor-default">
                <span className="text-sm font-semibold text-white whitespace-nowrap px-2 overflow-hidden text-ellipsis w-full text-center">{top3[2].name.split(' ')[0]}</span>
                <span className="text-xs text-amber-600 font-medium">{top3[2].totalPoints} pts</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Rest of Leaderboard */}
      <div className="glass rounded-xl border border-white/10 overflow-hidden animate-fade-in-up delay-300">
        {currentUserRank && currentUserRank > 3 && (
          <div className="p-4 bg-emerald-500/10 border-b border-emerald-500/20 flex items-center justify-center gap-2">
            <span className="text-sm text-emerald-400">You are currently ranked <strong>#{currentUserRank}</strong>! Keep contributing to climb the leaderboard.</span>
          </div>
        )}

        {leaderboard.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No contributors yet. Be the first!</div>
        ) : (
          <div className="divide-y divide-white/5">
            {rest.map((user, idx) => (
              <div key={user.id} className="flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-8 text-center font-bold text-slate-500">#{user.rank}</div>
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-medium shadow-inner border border-white/5">
                    {user.avatar ? <img src={user.avatar} className="w-full h-full rounded-full object-cover" /> : getInitials(user.name)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{user.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold tier-bg-${user.tier?.toLowerCase()} text-white`}>
                        {user.tier}
                      </span>
                      <span className="flex items-center gap-1"><FiAward className="w-3 h-3" /> {user.badgeCount}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-emerald-400 font-bold">{user.totalPoints.toLocaleString()} <span className="text-xs font-normal text-emerald-500">pts</span></div>
                  <div className="text-xs text-slate-500">{user.totalPlasticKg} kg total</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
