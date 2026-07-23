import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/login",
        {
          email,
          password,
        }
      );

      alert(response.data.message);

// Save logged-in user
localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);

navigate("/profile");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="page-container page-animation">
      <div className="glow-box">

        <h1>Login</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p
          style={{
            marginTop: "15px",
            cursor: "pointer",
            color: "#00d9ff",
            textAlign: "center",
          }}
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password?
        </p>

      </div>
    </div>
  );
}

export default Login;