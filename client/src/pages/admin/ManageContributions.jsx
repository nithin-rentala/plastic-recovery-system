import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Loading from '../../components/common/Loading';
import Modal from '../../components/common/Modal';
import { formatDate } from '../../utils/helpers';
import { STATUS_CONFIG } from '../../utils/constants';
import { FiCheck, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ManageContributions = () => {
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedContribution, setSelectedContribution] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

  const fetchContributions = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/admin/contributions?status=${filter}&page=${page}&limit=10`);
      setContributions(res.data.contributions);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      toast.error('Failed to load contributions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContributions();
  }, [filter, page]);

  const handleAction = async (id, status, reason = '') => {
    try {
      await API.patch(`/admin/contributions/${id}`, { status, rejectionReason: reason });
      toast.success(`Contribution ${status}`);
      setIsRejectModalOpen(false);
      fetchContributions();
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to ${status} contribution`);
    }
  };

  const openRejectModal = (contribution) => {
    setSelectedContribution(contribution);
    setRejectionReason('');
    setIsRejectModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Contributions</h1>
          <p className="text-slate-400 mt-1">Review and approve plastic contributions</p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-lg">
          {['pending', 'approved', 'rejected'].map(status => (
            <button
              key={status}
              onClick={() => { setFilter(status); setPage(1); }}
              className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${
                filter === status ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-4 text-xs text-slate-400 uppercase">User</th>
                <th className="p-4 text-xs text-slate-400 uppercase">Details</th>
                <th className="p-4 text-xs text-slate-400 uppercase">Location/Desc</th>
                <th className="p-4 text-xs text-slate-400 uppercase">Date</th>
                <th className="p-4 text-xs text-slate-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center"><Loading /></td></tr>
              ) : contributions.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-slate-500">No {filter} contributions</td></tr>
              ) : (
                contributions.map(c => (
                  <tr key={c._id} className="border-b border-white/5 hover:bg-white/5">
                    <td className="p-4">
                      <div className="font-medium text-white">{c.user?.name}</div>
                      <div className="text-xs text-slate-400">{c.user?.email}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-emerald-400">{c.weightKg} kg</div>
                      <div className="text-xs text-slate-400">{c.plasticType}</div>
                    </td>
                    <td className="p-4 max-w-xs">
                      <div className="text-sm text-slate-300 truncate" title={c.location}>{c.location || '—'}</div>
                      <div className="text-xs text-slate-500 truncate" title={c.description}>{c.description || '—'}</div>
                    </td>
                    <td className="p-4 text-sm text-slate-400">{formatDate(c.date)}</td>
                    <td className="p-4 text-right">
                      {c.status === 'pending' ? (
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleAction(c._id, 'approved')}
                            className="p-2 rounded bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                            title="Approve"
                          >
                            <FiCheck />
                          </button>
                          <button
                            onClick={() => openRejectModal(c)}
                            className="p-2 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20"
                            title="Reject"
                          >
                            <FiX />
                          </button>
                        </div>
                      ) : (
                         <span className={`text-xs px-2 py-1 rounded ${STATUS_CONFIG[c.status].bg} ${STATUS_CONFIG[c.status].color}`}>
                           {STATUS_CONFIG[c.status].label}
                         </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} title="Reject Contribution">
         <div className="space-y-4">
            <p className="text-sm text-slate-300">Please provide a reason for rejecting this {selectedContribution?.weightKg}kg contribution.</p>
            <textarea
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-red-500/50"
              rows="3"
              placeholder="e.g., Image missing, weight unrealistic..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
            <div className="flex justify-end gap-3 mt-4">
              <button onClick={() => setIsRejectModalOpen(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
              <button onClick={() => handleAction(selectedContribution._id, 'rejected', rejectionReason)} className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30">Reject</button>
            </div>
         </div>
      </Modal>
    </div>
  );
};

export default ManageContributions;
