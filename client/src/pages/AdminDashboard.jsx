import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Users, FileText, MessageCircle, AlertTriangle, UserX, Activity, LayoutDashboard, Flag } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">{[1,2,3,4,5,6].map(i => <div key={i} className="h-32 bg-slate-200 animate-pulse rounded-2xl" />)}</div>;

  const cards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', link: '/admin/users' },
    { label: 'Total Questions', value: stats.totalPosts, icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50', link: '/' },
    { label: 'Total Replies', value: stats.totalReplies, icon: MessageCircle, color: 'text-purple-600', bg: 'bg-purple-50', link: '/' },
    { label: 'Flagged Content', value: stats.flaggedContent, icon: Flag, color: 'text-amber-600', bg: 'bg-amber-50', link: '/admin/spam' },
    { label: 'Blocked Users', value: stats.blockedUsers, icon: UserX, color: 'text-red-600', bg: 'bg-red-50', link: '/admin/users' },
    { label: 'Active (7d)', value: stats.activeUsers, icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50', link: '/admin/analytics' },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <LayoutDashboard className="w-8 h-8 text-primary-600" />
        <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {cards.map((card, i) => (
          <Link key={i} to={card.link} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-500 font-medium mb-1">{card.label}</p>
                <h3 className="text-3xl font-black text-slate-900">{card.value}</h3>
              </div>
              <div className={`p-4 rounded-2xl ${card.bg} ${card.color} group-hover:scale-110 transition-transform`}>
                <card.icon className="w-8 h-8" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
            <div className="space-y-4">
               {/* Placeholder for activity log */}
               <div className="p-4 bg-slate-50 rounded-xl flex items-center gap-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <p className="text-sm text-slate-600 font-medium">System operational - High performance</p>
               </div>
               <div className="p-4 bg-slate-50 rounded-xl flex items-center gap-4">
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  <p className="text-sm text-slate-600 font-medium">Moderation queue has {stats.flaggedContent} items pending</p>
               </div>
            </div>
         </div>
         
         <div className="bg-primary-600 p-8 rounded-3xl text-white shadow-xl shadow-primary-500/20">
            <h2 className="text-xl font-bold mb-4">Platform Growth</h2>
            <p className="text-primary-100 mb-8">User registrations are up 12% this week. Great job, team!</p>
            <div className="h-40 flex items-end gap-2">
               {[40, 70, 55, 90, 65, 85, 100].map((h, i) => (
                 <div key={i} className="flex-1 bg-white/20 rounded-t-lg transition-all hover:bg-white/40" style={{ height: `${h}%` }} />
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
