import { useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/dashboard/StatsCard';
import ContributionForm from '../components/dashboard/ContributionForm';
import ContributionHistory from '../components/dashboard/ContributionHistory';
import RewardProgress from '../components/dashboard/RewardProgress';
import ContributionChart from '../components/charts/ContributionChart';
import ImpactChart from '../components/charts/ImpactChart';
import Loading from '../components/common/Loading';
import Modal from '../components/common/Modal';
import { FiPackage, FiAward, FiStar, FiDroplet } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchSummary = async () => {
    try {
      const res = await API.get('/rewards/summary');
      setSummary(res.data.summary);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Welcome back, {user?.name.split(' ')[0]} 👋</h1>
          <p className="text-slate-400 mt-1">Here's your environmental impact overview.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2"
        >
          <FiPackage className="w-5 h-5" />
          Log Contribution
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          icon={<FiPackage className="w-6 h-6" />}
          label="Total Plastic Removed"
          value={summary?.totalPlasticKg || 0}
          suffix=" kg"
          color="emerald"
          delay={0}
        />
        <StatsCard
          icon={<FiStar className="w-6 h-6" />}
          label="Total Reward Points"
          value={summary?.totalPoints || 0}
          color="amber"
          delay={100}
        />
        <StatsCard
          icon={<FiDroplet className="w-6 h-6" />}
          label="CO₂ Emissions Saved"
          value={summary?.impact?.co2SavedKg || 0}
          suffix=" kg"
          color="blue"
          delay={200}
        />
        <StatsCard
          icon={<FiAward className="w-6 h-6" />}
          label="Badges Earned"
          value={summary?.badges?.filter(b => b.earned).length || 0}
          color="purple"
          delay={300}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Column (Charts) */}
        <div className="lg:col-span-2 space-y-6">
          <ContributionChart monthlyStats={summary?.monthlyStats} />
          <ContributionHistory />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <RewardProgress
            totalPoints={summary?.totalPoints}
            tier={summary?.tier}
            tierProgress={summary?.tierProgress}
          />
          <ImpactChart typeBreakdown={summary?.typeBreakdown} />
        </div>
      </div>

      {/* Contribution Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Log Plastic Contribution">
        <ContributionForm
          onClose={() => setIsModalOpen(false)}
          onSuccess={fetchSummary}
        />
      </Modal>
    </div>
  );
};

export default Dashboard;
