import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");

let user = null;

try {
  user = storedUser ? JSON.parse(storedUser) : null;
} catch (error) {
  localStorage.removeItem("user");
  user = null;
}
  const handleLogout = () => {
    localStorage.removeItem("user");

    alert("Logged Out Successfully!");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h1 className="logo">Blogify</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link to="/create">Create Post</Link>
            <Link to="/profile">Profile</Link>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;