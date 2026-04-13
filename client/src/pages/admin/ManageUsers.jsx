import { useState, useEffect } from 'react';
import API from '../../api/axios';
import Loading from '../../components/common/Loading';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/admin/users${roleFilter ? `?role=${roleFilter}` : ''}`);
      setUsers(res.data.users);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, [roleFilter]);

  const toggleRole = async (user) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    if (!confirm(`Change ${user.name} to ${newRole}?`)) return;
    try {
      await API.patch(`/admin/users/${user._id}`, { role: newRole });
      toast.success('Role updated');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update role');
    }
  };

  const deleteUser = async (id) => {
    if (!confirm('Are you sure you want to completely delete this user and all their data?')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      toast.success('User deleted');
      fetchUsers();
    } catch (error) {
       toast.error(error.response?.data?.message || 'Failed to delete');
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Users</h1>
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none">
          <option value="" className="bg-slate-800">All Roles</option>
          <option value="user" className="bg-slate-800">Users</option>
          <option value="admin" className="bg-slate-800">Admins</option>
        </select>
      </div>

       <div className="glass rounded-xl border border-white/10 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-4 text-xs text-slate-400 uppercase">User</th>
                <th className="p-4 text-xs text-slate-400 uppercase">Role</th>
                <th className="p-4 text-xs text-slate-400 uppercase">Stats</th>
                <th className="p-4 text-xs text-slate-400 uppercase">Joined</th>
                <th className="p-4 text-xs text-slate-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center"><Loading /></td></tr>
              ) : (
                users.map(u => (
                  <tr key={u._id} className="border-b border-white/5 hover:bg-white/5">
                    <td className="p-4">
                      <div className="font-medium text-white">{u.name}</div>
                      <div className="text-xs text-slate-400">{u.email}</div>
                    </td>
                    <td className="p-4">
                       <span className={`text-xs px-2 py-1 rounded ${u.role==='admin'?'bg-purple-500/10 text-purple-400':'bg-slate-500/10 text-slate-400'}`}>{u.role}</span>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-emerald-400">{u.totalPoints} pts</div>
                      <div className="text-xs text-slate-400">{u.tier}</div>
                    </td>
                    <td className="p-4 text-sm text-slate-400">{formatDate(u.createdAt)}</td>
                    <td className="p-4 text-right space-x-2">
                       <button onClick={() => toggleRole(u)} className="text-xs px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-slate-300">Toggle Role</button>
                       <button onClick={() => deleteUser(u._id)} className="text-xs px-2 py-1 bg-red-500/10 hover:bg-red-500/20 rounded text-red-400">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
       </div>
    </div>
  )
}

export default ManageUsers;
