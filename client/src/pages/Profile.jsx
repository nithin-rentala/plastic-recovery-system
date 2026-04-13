import { useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/common/Loading';
import { getInitials, formatDate } from '../utils/helpers';
import { FiUser, FiMail, FiEdit2, FiCheck, FiX, FiAward } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, refreshUser } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: '' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, summaryRes] = await Promise.all([
          API.get('/users/profile'),
          API.get('/rewards/summary')
        ]);
        setProfileData(profileRes.data.user);
        setSummary(summaryRes.data.summary);
        setEditForm({ name: profileRes.data.user.name });
      } catch (error) {
        toast.error('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleUpdateProfile = async () => {
    try {
      await API.put('/users/profile', { name: editForm.name });
      toast.success('Profile updated');
      setProfileData({ ...profileData, name: editForm.name });
      setEditing(false);
      refreshUser();
    } catch (error) {
      toast.error('Update failed');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Profile Card */}
      <div className="glass rounded-xl border border-white/10 p-6 sm:p-8 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold shadow-xl border-4 ${summary?.tier === 'Platinum' ? 'border-gray-300' : summary?.tier === 'Gold' ? 'border-yellow-400' : summary?.tier === 'Silver' ? 'border-gray-400' : 'border-amber-700'} tier-bg-${summary?.tier?.toLowerCase()} text-white`}>
            {getInitials(profileData?.name)}
          </div>

          <div className="flex-1">
            {editing ? (
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ name: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded px-3 py-1.5 text-white focus:outline-none focus:border-emerald-500 text-lg sm:text-xl font-bold w-full max-w-xs"
                />
                <button onClick={handleUpdateProfile} className="p-1.5 rounded bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors">
                  <FiCheck />
                </button>
                <button onClick={() => { setEditing(false); setEditForm({ name: profileData.name }); }} className="p-1.5 rounded bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors">
                  <FiX />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">{profileData?.name}</h1>
                <button onClick={() => setEditing(true)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all outline-none">
                  <FiEdit2 className="w-4 h-4" />
                </button>
              </div>
            )}
            <p className="text-slate-400 flex items-center gap-2">
              <FiMail className="w-4 h-4" />
              {profileData?.email}
            </p>
            <div className="flex items-center gap-3 mt-3">
              <span className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase text-white tier-bg-${summary?.tier?.toLowerCase()} shadow-lg`}>
                {summary?.tier} Tier
              </span>
              <span className="text-xs text-slate-500">Joined {formatDate(profileData?.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <FiAward className="text-emerald-400" />
        Achievements & Badges
      </h2>
      <div className="glass rounded-xl border border-white/10 p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {summary?.badges?.map(badge => (
            <div
              key={badge.id}
              className={`flex flex-col items-center text-center p-4 rounded-xl border transition-all ${
                badge.earned
                  ? 'bg-gradient-to-b from-white/5 to-transparent border-white/10 hover-lift shadow-lg'
                  : 'bg-black/20 border-white/5 opacity-50 grayscale'
              }`}
            >
              <div className={`text-4xl mb-2 ${badge.earned ? 'animate-bounce-subtle' : ''}`}>{badge.icon}</div>
              <h4 className={`text-sm font-semibold mb-1 ${badge.earned ? 'text-white' : 'text-slate-400'}`}>{badge.name}</h4>
              <p className="text-[10px] text-slate-500 leading-tight">{badge.description}</p>
              {!badge.earned && <div className="mt-2 text-[10px] font-medium text-slate-600 bg-slate-800 px-2 py-0.5 rounded">Locked</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
