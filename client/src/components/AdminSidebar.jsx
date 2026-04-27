import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Flag, BarChart, ChevronRight } from 'lucide-react';

const AdminSidebar = () => {
  const location = useLocation();

  const menu = [
    { label: 'Overview', icon: LayoutDashboard, path: '/admin' },
    { label: 'Users', icon: Users, path: '/admin/users' },
    { label: 'Spam queue', icon: Flag, path: '/admin/spam' },
    { label: 'Analytics', icon: BarChart, path: '/admin/analytics' },
  ];

  return (
    <div className="w-full lg:w-64 space-y-2 mb-8 lg:mb-0">
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
        <h2 className="px-4 text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-4 items-center flex gap-2">
          Management
        </h2>
        <div className="space-y-1">
          {menu.map(item => (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl transition-all font-bold ${location.pathname === item.path ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                {item.label}
              </div>
              <ChevronRight className={`w-4 h-4 opacity-50 ${location.pathname === item.path ? 'block' : 'hidden'}`} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
