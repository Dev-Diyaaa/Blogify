import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function BlogDetails() {

  const { id } = useParams();

  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetchBlog();
  }, []);

  const fetchBlog = async () => {
    try {

      const response = await axios.get(
        `http://localhost:5000/api/posts/${id}`
      );

      setBlog(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  if (!blog) {
    return (
      <div className="page-container">
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div className="page-container page-animation">

      <div className="glow-box">

        <h3>{blog.author}</h3>

        <small>
          {new Date(blog.createdAt).toLocaleDateString()}
        </small>

        <h1>{blog.title}</h1>

        <hr />

        <p
          style={{
            marginTop: "20px",
            lineHeight: "2"
          }}
        >
          {blog.content}
        </p>

      </div>

    </div>
  );
}

export default BlogDetails;