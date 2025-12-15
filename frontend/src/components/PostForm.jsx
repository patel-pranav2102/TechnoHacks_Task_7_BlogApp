import { useEffect, useState } from "react";

export default function PostForm({ onCreate, editing, onUpdate }){
  const [form, setForm] = useState({ title:"", body:"", author:"", tags:"" });

  useEffect(()=>{ if(editing){ setForm({ title:editing.title, body:editing.body, author:editing.author || "", tags:(editing.tags || []).join(",") }); } }, [editing]);

  const submit = async (e)=>{
    e.preventDefault();
    try {
      const payload = { ...form, tags: form.tags ? form.tags.split(",").map(t=>t.trim()).filter(Boolean) : [] };
      if(editing) await onUpdate(editing._id, payload); else await onCreate(payload);
      setForm({ title:"", body:"", author:"", tags:"" });
    } catch (err) {
      console.error("Form submission error:", err);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4 bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20">
      <input placeholder="Title (5-100 chars)" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required minLength={5} maxLength={100} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
      <textarea placeholder="Body (min 20 chars)" value={form.body} onChange={e=>setForm({...form,body:e.target.value})} required minLength={20} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent min-h-32 transition-all" />
      <input placeholder="Author" value={form.author} onChange={e=>setForm({...form,author:e.target.value})} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
      <input placeholder="Tags (comma separated)" value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
      <button type="submit" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">{editing ? "Update Post" : "Create Post"}</button>
    </form>
  );
}
