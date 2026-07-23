import { useState } from "react";
import axios from "axios";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

try {
  const response = await axios.post(
    "http://localhost:5000/api/posts",
    {
      title,
      content,
      author: user.username,
      email: user.email,
    }
  );
      alert("Blog Created Successfully");

      setTitle("");
      setContent("");
    } catch (error) {
      console.log(error);

      alert("Error sending blog");
    }
  };

  return (
    <div className="create-post">
      <h1>Create New Blog</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your blog content..."
          rows="10"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <button type="submit">
          Publish Blog
        </button>
      </form>
    </div>
  );
}

export default CreatePost;