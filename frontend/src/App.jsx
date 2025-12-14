import { useEffect, useState } from "react";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import { fetchPosts, createPost, updatePost, deletePost } from "./api";

export default function App(){
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async ()=> {
    try {
      const res = await fetchPosts();
      setPosts(res.data ?? res);
    } catch (err) {
      console.error("Failed to load posts:", err);
      alert("Failed to load posts");
    }
  };
  useEffect(()=>{ load(); }, []);

  const onCreate = async (p)=>{
    try {
      await createPost(p);
      await load();
    } catch (err) {
      console.error("Failed to create post:", err);
      alert("Failed to create post");
    }
  };
  const onUpdate = async (id, p)=>{
    try {
      await updatePost(id, p);
      setEditing(null);
      await load();
    } catch (err) {
      console.error("Failed to update post:", err);
      alert("Failed to update post");
    }
  };
  const onDelete = async (id)=>{
    if(confirm("Delete?")){
      try {
        await deletePost(id);
        await load();
      } catch (err) {
        console.error("Failed to delete post:", err);
        alert("Failed to delete post");
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 min-h-screen">
      <div className="text-center mb-10">
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 pb-4">Blog</h1>
        <p className="text-gray-600 text-lg">Share your thoughts with the world</p>
      </div>
      <PostForm onCreate={onCreate} editing={editing} onUpdate={onUpdate} />
      <div className="my-10"></div>
      <PostList posts={posts} onEdit={setEditing} onDelete={onDelete} editing={editing} />
    </div>
  );
}
