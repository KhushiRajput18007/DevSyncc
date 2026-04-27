import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import { Eye, Clock, User as UserIcon, Trash2 } from 'lucide-react';
import ReplySection from '../components/ReplySection';
import { toast } from 'react-hot-toast';

const PostDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchPost = useCallback(async () => {
    try {
      const { data } = await api.get(`/posts/${id}`);
      setPost(data);
    } catch {
      toast.error("Post not found");
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await api.delete(`/posts/${id}`);
      toast.success("Post deleted");
      navigate('/');
    } catch {
      toast.error("Failed to delete post");
    }
  };

  if (loading) return <div className="animate-pulse space-y-4 pt-12"><div className="h-12 bg-slate-200 rounded w-3/4 mx-auto" /><div className="h-64 bg-slate-200 rounded w-full mx-auto" /></div>;
  if (!post) return null;

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 mb-8 shadow-sm">
        <div className="flex justify-between items-start mb-6">
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
          {(user?._id === post.user_id._id || user?.role === 'admin') && (
            <button onClick={handleDelete} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors">
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>

        <h1 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">{post.title}</h1>

        <div className="flex items-center gap-6 border-y border-slate-100 py-4 mb-8 text-sm text-slate-500">
           <div className="flex items-center gap-2">
             <UserIcon className="w-4 h-4" />
             <span className="font-semibold text-slate-700">{post.user_id.username}</span>
           </div>
           <div className="flex items-center gap-2">
             <Clock className="w-4 h-4" />
             <span>Asked {formatDistanceToNow(new Date(post.createdAt))} ago</span>
           </div>
           <div className="flex items-center gap-2">
             <Eye className="w-4 h-4" />
             <span>{post.view_count} views</span>
           </div>
        </div>

        <div className="prose max-w-none mb-12 text-slate-700 leading-relaxed text-lg">
          <ReactMarkdown>{post.description}</ReactMarkdown>
        </div>

        {post.images && post.images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {post.images.map((img, i) => (
              <img key={i} src={img} alt="" className="rounded-2xl border border-slate-100 shadow-sm w-full h-auto object-cover max-h-[400px]" />
            ))}
          </div>
        )}
      </div>

      <ReplySection postId={id} />
    </div>
  );
};

export default PostDetail;
