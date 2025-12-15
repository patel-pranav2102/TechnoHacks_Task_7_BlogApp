export const API = "https://technohacks-task-7-blogapp.onrender.com/api"; // with vite proxy this points to backend

const opts = {
  headers: { "Content-Type": "application/json" }
};

async function handleResponse(response) {
  if (!response.ok) {
    let errorMsg = `HTTP ${response.status}`;
    try {
      const error = await response.json();
      errorMsg = error.message || errorMsg;
    } catch (e) {
      // Response is not JSON
    //   console.log("not json")
    }
    throw new Error(errorMsg);
  }
  return response.json();
}

export async function fetchPosts() {
  try {
    const response = await fetch(`${API}/posts`);
    return handleResponse(response);
  } catch (err) {
    console.error("fetchPosts error:", err);
    throw err;
  }
}

export async function createPost(payload) {
  try {
    const response = await fetch(`${API}/posts`, { method: "POST", body: JSON.stringify(payload), ...opts });
    return handleResponse(response);
  } catch (err) {
    console.error("createPost error:", err);
    throw err;
  }
}

export async function updatePost(id, payload) {
  try {
    const response = await fetch(`${API}/posts/${id}`, { method: "PATCH", body: JSON.stringify(payload), ...opts });
    return handleResponse(response);
  } catch (err) {
    console.error("updatePost error:", err);
    throw err;
  }
}

export async function deletePost(id) {
  try {
    const response = await fetch(`${API}/posts/${id}`, { method: "DELETE" });
    return handleResponse(response);
  } catch (err) {
    console.error("deletePost error:", err);
    throw err;
  }
}
