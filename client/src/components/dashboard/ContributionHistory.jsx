import { useState, useEffect } from 'react';
import API from '../../api/axios';
import { STATUS_CONFIG } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';
import { FiFilter, FiTrash2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ContributionHistory = () => {
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', plasticType: '' });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchContributions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 8 });
      if (filters.status) params.append('status', filters.status);
      if (filters.plasticType) params.append('plasticType', filters.plasticType);

      const res = await API.get(`/contributions?${params}`);
      setContributions(res.data.contributions);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      toast.error('Failed to load contributions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchContributions(); }, [page, filters]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this pending contribution?')) return;
    try {
      await API.delete(`/contributions/${id}`);
      toast.success('Contribution deleted');
      fetchContributions();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete');
    }
  };

  return (
    <div className="glass rounded-xl border border-white/10">
      {/* Header with filters */}
      <div className="p-4 border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <FiFilter className="w-4 h-4 text-emerald-400" />
          Contribution History
        </h3>
        <div className="flex gap-2">
          <select
            value={filters.status}
            onChange={(e) => { setFilters({ ...filters, status: e.target.value }); setPage(1); }}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-emerald-500/50"
          >
            <option value="" className="bg-slate-800">All Status</option>
            <option value="pending" className="bg-slate-800">Pending</option>
            <option value="approved" className="bg-slate-800">Approved</option>
            <option value="rejected" className="bg-slate-800">Rejected</option>
          </select>
          <select
            value={filters.plasticType}
            onChange={(e) => { setFilters({ ...filters, plasticType: e.target.value }); setPage(1); }}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-emerald-500/50"
          >
            <option value="" className="bg-slate-800">All Types</option>
            {['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS', 'Other'].map(type => (
              <option key={type} value={type} className="bg-slate-800">{type}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left p-3 text-xs font-medium text-slate-500 uppercase">Date</th>
              <th className="text-left p-3 text-xs font-medium text-slate-500 uppercase">Type</th>
              <th className="text-left p-3 text-xs font-medium text-slate-500 uppercase">Weight</th>
              <th className="text-left p-3 text-xs font-medium text-slate-500 uppercase">Points</th>
              <th className="text-left p-3 text-xs font-medium text-slate-500 uppercase">Status</th>
              <th className="text-left p-3 text-xs font-medium text-slate-500 uppercase">Location</th>
              <th className="text-right p-3 text-xs font-medium text-slate-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-slate-500">Loading...</td>
              </tr>
            ) : contributions.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-slate-500">No contributions found</td>
              </tr>
            ) : (
              contributions.map((c) => {
                const statusCfg = STATUS_CONFIG[c.status];
                return (
                  <tr key={c._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="p-3 text-sm text-slate-300">{formatDate(c.date)}</td>
                    <td className="p-3">
                      <span className="text-sm font-medium text-white bg-white/5 px-2 py-0.5 rounded">{c.plasticType}</span>
                    </td>
                    <td className="p-3 text-sm font-semibold text-white">{c.weightKg} kg</td>
                    <td className="p-3 text-sm font-semibold text-emerald-400">{c.pointsEarned || '—'}</td>
                    <td className="p-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusCfg.color} ${statusCfg.bg} ${statusCfg.border}`}>
                        {statusCfg.label}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-slate-400">{c.location || '—'}</td>
                    <td className="p-3 text-right">
                      {c.status === 'pending' && (
                        <button
                          onClick={() => handleDelete(c._id)}
                          className="p-1.5 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
                          title="Delete"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-white/10 flex items-center justify-center gap-2">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm text-slate-400">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ContributionHistory;
