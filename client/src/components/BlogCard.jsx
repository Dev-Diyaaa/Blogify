import { Link } from "react-router-dom";

function BlogCard({ title, description }) {
  return (
    <div className="blog-card">
      <h2>{title}</h2>

      <p>{description}</p>

      <Link to="/blog">
        <button>Read More</button>
      </Link>
    </div>
  );
}

export default BlogCard;