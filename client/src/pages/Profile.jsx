import BlogCard from "../components/BlogCard";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Profile() {
  const [posts, setPosts] = useState([]);

useEffect(() => {
  fetchPosts();
}, []);

const fetchPosts = async () => {
  try {
    const response = await axios.get(
      "http://localhost:5000/api/posts"
    );

    const loggedUser = JSON.parse(
      localStorage.getItem("user")
    );

    const myBlogs = response.data.filter(
      (post) => post.email === loggedUser.email
    );

    setPosts(myBlogs);

  } catch (error) {
    console.log(error);
  }
};
const deleteBlog = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this blog?"
  );

  if (!confirmDelete) return;

  try {

    await axios.delete(
      `http://localhost:5000/api/posts/${id}`
    );

    // Remove the deleted blog from the page
    setPosts(posts.filter((post) => post._id !== id));

    alert("Blog deleted successfully!");

  } catch (error) {

    console.log(error);

    alert("Unable to delete blog.");

  }

};
const [user, setUser] = useState({});

useEffect(() => {
  const loggedUser = JSON.parse(localStorage.getItem("user"));

  if (loggedUser) {
    setUser(loggedUser);
  }
}, []);
  return (
    <div className="page-container">

      <div className="glow-box profile-box">

        <img
  src={`https://ui-avatars.com/api/?name=${user.username}&background=0D8ABC&color=fff&size=200`}
  alt={user.username}
  className="profile-image"
/>

        <h1>{user.username}</h1>

        <h3>Full Stack Developer | Blogger</h3>

        <p className="bio">
          Passionate about Web Development, AI,
          React, Node.js and creating modern applications.
        </p>

        <hr />

       <p>📧 {user.email}</p>
        <p>📍 Kerala, India</p>

        <button>Edit Profile</button>

      </div>

      <div className="glow-box">
        <h2>🚀 Interested Areas</h2>

        <div className="skills">
          <span>React.js</span>
          <span>Node.js</span>
          <span>MongoDB</span>
          <span>AI</span>
          <span>UI/UX</span>
        </div>
      </div>

      <div className="glow-box">
        <h2>📊 Statistics</h2>

        <p>Blogs Published: {posts.length}</p>
        <p>Total Views: 1,250</p>
        <p>Member Since: June 2026</p>
      </div>

      <div className="glow-box">
        <h2>📝 My Blogs</h2>

        {posts.map((post) => (
  <div
    key={post._id}
    className="blog-card"
  >
    <h3>{post.title}</h3>

    <p>
      {post.content.substring(0, 150)}...
    </p>

    <div className="blog-buttons">

  <Link
    to={`/blog/${post._id}`}
    className="read-btn"
  >
    Read More →
  </Link>

  <button
    className="delete-btn"
    onClick={() => deleteBlog(post._id)}
  >
    🗑 Delete
  </button>

</div>
  </div>
))}
      </div>

    </div>
  );
}

export default Profile;