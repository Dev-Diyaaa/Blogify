function PostFeed({ title, content }) {
  return (
    <div className="feed-card">

      <div className="feed-header">

        <img
          src="https://i.pravatar.cc/60?img=47"
          alt="profile"
        />

        <div>
          <h3>Diya Vinod</h3>
          <p>Full Stack Developer</p>
        </div>

      </div>

      <h2>{title}</h2>

      <p>{content}</p>

      <div className="feed-actions">
        <button>❤️ Like</button>
        <button>💬 Comment</button>
        <button>🔁 Repost</button>
        <button>📤 Share</button>
      </div>

    </div>
  );
}

export default PostFeed;