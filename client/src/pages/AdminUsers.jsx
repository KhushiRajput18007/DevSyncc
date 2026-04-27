import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { UserX, UserCheck, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/admin/users?page=${page}`);
      setUsers(data.users);
      setTotalPages(data.pages);
    } catch {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const toggleBlock = async (id, status) => {
    try {
      if (status === 'active') {
        await api.patch(`/admin/users/${id}/block`);
        toast.success("User blocked");
      } else {
        await api.patch(`/admin/users/${id}/unblock`);
        toast.success("User unblocked");
      }
      fetchUsers();
    } catch {
      toast.error("Action failed");
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-slate-900">Manage Users</h1>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input type="text" placeholder="Search by username..." className="input-field pl-10" />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Abuse Count</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              [1,2,3,4,5].map(i => <tr key={i} className="animate-pulse px-6 py-4"><td colSpan="6" className="h-16 bg-slate-50" /></tr>)
            ) : (
              users.map(u => (
                <tr key={u._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                       {u.username[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{u.username}</p>
                      <p className="text-xs text-slate-500">{u.full_name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${u.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded font-bold ${u.abuse_count > 0 ? 'text-red-500 bg-red-50' : 'text-slate-400'}`}>
                      {u.abuse_count}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`flex items-center gap-1.5 text-xs font-bold ${u.status === 'active' ? 'text-emerald-600' : 'text-red-600'}`}>
                       <div className={`w-2 h-2 rounded-full ${u.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                       {u.status}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {u.role !== 'admin' && (
                      <button 
                        onClick={() => toggleBlock(u._id, u.status)}
                        className={`p-2 rounded-lg transition-all ${u.status === 'active' ? 'text-red-600 hover:bg-red-50' : 'text-emerald-600 hover:bg-emerald-50'}`}
                        title={u.status === 'active' ? 'Block User' : 'Unblock User'}
                      >
                        {u.status === 'active' ? <UserX className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        
        {/* Pagination Foot */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Showing page {page} of {totalPages}</span>
            <div className="flex gap-2">
              <button 
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="p-1 border border-slate-200 rounded disabled:opacity-50"
              ><ChevronLeft className="w-4 h-4" /></button>
              <button 
                disabled={page === totalPages}
                onClick={() => setPage(p => p + 1)}
                className="p-1 border border-slate-200 rounded disabled:opacity-50"
              ><ChevronRight className="w-4 h-4" /></button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
