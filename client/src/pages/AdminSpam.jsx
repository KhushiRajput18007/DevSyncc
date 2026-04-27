import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { Flag, Trash2, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminSpam = () => {
  const [flagged, setFlagged] = useState({ flaggedPosts: [], flaggedReplies: [] });
  const [loading, setLoading] = useState(true);

  const fetchFlagged = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/flagged');
      setFlagged(data);
    } catch {
      toast.error("Failed to load flagged content");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFlagged();
  }, [fetchFlagged]);

  const deleteContent = async (id) => {
    if (!window.confirm("Delete this content?")) return;
    try {
      await api.delete(`/admin/content/${id}`); // Need to define this route/controller
      toast.success("Content deleted");
      fetchFlagged();
    } catch {
      toast.error("Failed to delete content");
    }
  };

  if (loading) return <div className="pt-20 text-center"><ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-4 animate-bounce" /><p>Scanning for threats...</p></div>;

  const allFlagged = [
    ...flagged.flaggedPosts.map(p => ({ ...p, type: 'Post', text: p.title })),
    ...flagged.flaggedReplies.map(r => ({ ...r, type: 'Reply', text: r.content.substring(0, 50) + '...' }))
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
          <Flag className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Spam Moderation</h1>
          <p className="text-slate-500 font-medium">Review AI-flagged content for violations</p>
        </div>
      </div>

      <div className="space-y-4">
        {allFlagged.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-300 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
            <p className="text-slate-600 font-bold">Clear Skies! No flagged content found.</p>
          </div>
        ) : (
          allFlagged.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-red-100 shadow-sm flex flex-col md:flex-row justify-between gap-6 border-l-8 border-l-red-500">
               <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                     <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${item.type === 'Post' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                       {item.type}
                     </span>
                     <span className="text-xs text-slate-400">By @{item.user_id?.username}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.text}</h3>
                  <div className="p-3 bg-red-50 rounded-xl flex items-start gap-3">
                     <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                     <div>
                        <p className="text-sm font-bold text-red-900">AI Reason: {item.flag_reason}</p>
                        <p className="text-xs text-red-700 mt-1 uppercase tracking-widest font-black">Confidence: {(item.ai_confidence * 100).toFixed(0)}%</p>
                     </div>
                  </div>
               </div>
               
               <div className="flex flex-row md:flex-col gap-2 justify-center">
                  <button 
                    onClick={() => deleteContent(item._id)}
                    className="flex-1 md:flex-none p-3 bg-red-600 text-white rounded-2xl hover:bg-red-700 transition-colors flex items-center justify-center gap-2 font-bold"
                  >
                     <Trash2 className="w-5 h-5" /> Delete
                  </button>
                  <button className="flex-1 md:flex-none p-3 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 font-bold">
                     Dismiss
                  </button>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminSpam;
