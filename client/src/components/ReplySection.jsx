import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { MessageSquare, Send, User, Sparkles } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const ReplySection = ({ postId }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [replies, setReplies] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchReplies = useCallback(async () => {
    try {
      const { data } = await api.get(`/posts/${postId}/replies`);
      setReplies(data);
    } catch {
      console.error("Failed to fetch replies");
    }
  }, [postId]);

  useEffect(() => {
    fetchReplies();
  }, [fetchReplies]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please login to reply");
    if (!content.trim()) return;

    setLoading(true);
    try {
      const { data } = await api.post(`/posts/${postId}/replies`, { content });
      if (data.is_flagged) {
        toast.error("Your reply was flagged for moderation.");
      } else {
        setReplies([...replies, { ...data, user_id: user }]);
        setContent('');
        toast.success("Reply posted!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post reply");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-primary-600 pl-4">{replies.length} Replies</h2>
      </div>

      <div className="space-y-6">
        {replies.map(reply => (
          <div key={reply._id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-4">
            <div className="w-10 h-10 bg-slate-200 rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden">
               {reply.user_id?.profile_picture ? <img src={reply.user_id.profile_picture} alt="" /> : <User className="w-6 h-6 text-slate-500" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                 <span className="font-bold text-slate-800">{reply.user_id?.username}</span>
                 <span className="text-xs text-slate-400">• {formatDistanceToNow(new Date(reply.createdAt))} ago</span>
              </div>
              <p className="text-slate-700 whitespace-pre-wrap">{reply.content}</p>
            </div>
          </div>
        ))}
      </div>

      {user ? (
        <div className="bg-white p-6 rounded-3xl border border-primary-100 shadow-lg shadow-primary-500/5">
          <label className="block text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary-600" /> Your Answer
          </label>
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="input-field min-h-[150px] resize-none"
              placeholder="Write your constructive reply here..."
            />
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2 text-primary-600 text-[10px] font-bold uppercase tracking-widest">
                 <Sparkles className="w-3 h-3" /> AI Moderation Enabled
               </div>
               <button 
                 disabled={loading}
                 className="btn-primary flex items-center gap-2 px-8"
               >
                 {loading ? 'Posting...' : <>Post Reply <Send className="w-4 h-4" /></>}
               </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-slate-100 p-8 rounded-3xl text-center">
          <p className="text-slate-600 mb-4">Join the community to share your knowledge.</p>
          <button onClick={() => navigate('/login')} className="btn-primary">Login to Reply</button>
        </div>
      )}
    </div>
  );
};

export default ReplySection;
