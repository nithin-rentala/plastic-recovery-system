import { useState, useEffect } from 'react';
import API from '../api/axios';
import Loading from '../components/common/Loading';
import StatsCard from '../components/dashboard/StatsCard';
import { FiUsers, FiPackage, FiCheckSquare, FiTrendingUp } from 'react-icons/fi';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await API.get('/admin/analytics');
        setAnalytics(res.data.analytics);
      } catch (error) {
        toast.error('Failed to load admin analytics');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-slate-400 mt-1">Platform overview and statistics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard icon={<FiUsers />} label="Total Users" value={analytics?.totalUsers} color="blue" />
        <StatsCard icon={<FiPackage />} label="Total Plastic (kg)" value={analytics?.totalPlasticKg} color="emerald" delay={100} />
        <StatsCard icon={<FiTrendingUp />} label="Points Awarded" value={analytics?.totalPointsAwarded} color="amber" delay={200} />
        <StatsCard icon={<FiCheckSquare />} label="Pending Approvals" value={analytics?.pendingContributions} color="purple" delay={300} />
      </div>

      {/* Advanced analytics (charts) could go here in future */}
      <div className="glass rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Users</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5">
                <th className="p-3 text-xs text-slate-500 uppercase">Name</th>
                <th className="p-3 text-xs text-slate-500 uppercase">Email</th>
                <th className="p-3 text-xs text-slate-500 uppercase">Tier</th>
                <th className="p-3 text-xs text-slate-500 uppercase">Points</th>
              </tr>
            </thead>
            <tbody>
              {analytics?.recentUsers?.map(user => (
                <tr key={user._id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-3 font-medium text-white">{user.name}</td>
                  <td className="p-3 text-sm text-slate-400">{user.email}</td>
                  <td className="p-3"><span className={`text-xs px-2 py-0.5 rounded-full tier-bg-${user.tier?.toLowerCase()} text-white`}>{user.tier}</span></td>
                  <td className="p-3 text-emerald-400 font-semibold">{user.totalPoints}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
