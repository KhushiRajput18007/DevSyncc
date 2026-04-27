import { BarChart, TrendingUp, Users, Flag, Clock } from 'lucide-react';

const AdminAnalytics = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <BarChart className="w-8 h-8 text-primary-600" />
        <h1 className="text-3xl font-bold text-slate-900">Advanced Analytics</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><TrendingUp className="text-emerald-500" /> Posts Over Time</h2>
            <div className="h-64 bg-slate-50 rounded-2xl flex items-end justify-between p-6 gap-2">
               {[20, 35, 45, 30, 55, 75, 90, 80, 100, 110, 95, 120].map((h, i) => (
                 <div key={i} className="flex-1 bg-primary-500/20 rounded-t-sm hover:bg-primary-500 transition-colors cursor-pointer" style={{ height: `${h}%` }} title={`Month ${i+1}: ${h} posts`} />
               ))}
            </div>
            <div className="flex justify-between mt-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest px-2">
               <span>Jan</span><span>Apr</span><span>Jul</span><span>Oct</span><span>Dec</span>
            </div>
         </div>

         <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Flag className="text-red-500" /> Abuse Incidents</h2>
            <div className="space-y-4">
               {[
                 { label: 'Spam', value: 45, color: 'bg-red-500' },
                 { label: 'Hate Speech', value: 12, color: 'bg-orange-500' },
                 { label: 'Profanity', value: 28, color: 'bg-amber-500' },
                 { label: 'Harassment', value: 15, color: 'bg-yellow-500' },
               ].map((item, i) => (
                 <div key={i}>
                    <div className="flex justify-between text-sm mb-1 font-medium">
                       <span>{item.label}</span>
                       <span>{item.value}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                       <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }} />
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
         <h2 className="text-xl font-bold mb-6">Top Tags Activity</h2>
         <div className="flex flex-wrap gap-4">
            {['javascript', 'react', 'node.js', 'mongodb', 'tailwind', 'express', 'css', 'html', 'python', 'java'].map((tag, i) => (
              <div key={tag} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary-200 transition-all cursor-default">
                 <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-slate-400 border border-slate-100">#{i+1}</div>
                 <div>
                    <p className="font-bold text-slate-800">#{tag}</p>
                    <p className="text-xs text-slate-500">{100 - (i*8)} posts</p>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
