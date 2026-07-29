import React, { useState } from "react";
import "./App.css";

function App() {
  const limits = {
    Twitter: 280,
    LinkedIn: 3000,
    Instagram: 2200,
  };

  const [platform, setPlatform] = useState("Twitter");
  const [post, setPost] = useState("");

  const limit = limits[platform];
  const remaining = limit - post.length;

  return (
    <div className="container">
      <div className="card">
        <h1>📱 Social Media Post Composer</h1>

        <label>Select Platform</label>

        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
        >
          <option>Twitter</option>
          <option>LinkedIn</option>
          <option>Instagram</option>
        </select>

        <textarea
          placeholder="Write your post here..."
          value={post}
          onChange={(e) => setPost(e.target.value)}
        />

        <p>
          Characters: <b>{post.length}</b> / {limit}
        </p>

        {remaining >= 0 ? (
          <p className="success">
            ✅ Valid for {platform} ({remaining} characters left)
          </p>
        ) : (
          <p className="error">
            ❌ Character limit exceeded by {-remaining}
          </p>
        )}

       <button
  disabled={remaining < 0 || post.length === 0}
  onClick={() => alert("Post Published Successfully!")}
>
  Publish
</button>
      </div>
    </div>
  );
}

export default App;