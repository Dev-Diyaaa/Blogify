import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/posts"
      );

      // Show newest blogs first
      setBlogs(response.data.reverse());
    } catch (error) {
      console.log(error);
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    return (
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
     (blog.author || "").toLowerCase().includes(search.toLowerCase()) ||
      blog.content.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="page-container page-animation">

      {/* Hero Section */}

      <div className="hero-section">
        <h1>Welcome to Blogify</h1>

        <p>
          Discover inspiring blogs from developers,
          designers and creators around the world.
        </p>
      </div>

      {/* Search */}

      <div className="search-container">

        <input
          type="text"
          placeholder="🔍 Search blogs by title, author or content..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

      </div>

      <div className="home-layout">

        {/* Blog Feed */}

        <div className="feed">

          {filteredBlogs.length === 0 ? (

            <div className="glow-box">

              <h2>No blogs found 😔</h2>

              <p>
                Try searching with a different keyword.
              </p>

            </div>

          ) : (

            filteredBlogs.map((blog) => (

              <div
                key={blog._id}
                className="feed-card"
              >

                <div className="feed-header">

                  <img
                    src={`https://ui-avatars.com/api/?name=${blog.author}&background=0D8ABC&color=fff`}
                    alt={blog.author}
                    className="feed-profile"
                  />

                  <div>

                    <h3>{blog.author || "Anonymous"}</h3>

                    <small>
                      {new Date(
                        blog.createdAt
                      ).toLocaleDateString()}
                    </small>

                  </div>

                </div>

                <h2>{blog.title}</h2>

                <p>
                  {blog.content.length > 150
                    ? blog.content.substring(0, 150) +
                      "..."
                    : blog.content}
                </p>

                <div className="feed-actions">

                  <button>❤️ Like</button>

                  <button>💬 Comment</button>

                  <button>🔁 Repost</button>

                  <button>📤 Share</button>

                </div>

                <Link
                  to={`/blog/${blog._id}`}
                  className="read-btn"
                >
                  Read More →
                </Link>

              </div>

            ))
          )}

        </div>

        {/* Sidebar */}

        <div className="sidebar">

          <div className="sidebar-card">

            <h2>🔥 Trending</h2>

            <ul>
              <li>React.js</li>
              <li>Node.js</li>
              <li>Artificial Intelligence</li>
              <li>MongoDB</li>
              <li>Web Development</li>
            </ul>

          </div>

          <div className="sidebar-card">

            <h2>Popular Tags</h2>

            <div className="tags">

              <span>#React</span>

              <span>#Node</span>

              <span>#MongoDB</span>

              <span>#AI</span>

              <span>#JavaScript</span>

              <span>#CSS</span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;