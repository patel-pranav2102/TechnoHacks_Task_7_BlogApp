export default function PostList({ posts=[], onEdit, onDelete, editing }){
  if(!posts.length) return <div className="text-gray-600 text-center py-12 text-lg bg-white/60 backdrop-blur-sm rounded-2xl">No posts yet. Create your first post!</div>;
  return (
    <div className="grid gap-6">
      {posts.map(p => (
        <article key={p._id} className="bg-white/80 backdrop-blur-sm border border-white/20 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">{p.title}</h3>
          <small className="text-gray-500 text-sm font-medium">By {p.author || "Anonymous"} • {new Date(p.createdAt).toLocaleString()}</small>
          <p className="text-gray-700 mt-4 mb-4 leading-relaxed">{p.body}</p>
          {p.tags?.length ? <div className="flex flex-wrap gap-2 mb-4">{p.tags.map((tag,i)=><span key={i} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">{tag}</span>)}</div> : null}
          <div className="flex gap-3">
            {onEdit && <button onClick={()=>onEdit(p)} className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-5 py-2 rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-all text-sm font-semibold shadow-md hover:shadow-lg">Edit</button>}
            {onDelete && <button onClick={()=>onDelete(p._id)} disabled={editing?._id === p._id} className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-5 py-2 rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all text-sm font-semibold shadow-md hover:shadow-lg disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed disabled:opacity-60">Delete</button>}
          </div>
        </article>
      ))}
    </div>
  );
}
