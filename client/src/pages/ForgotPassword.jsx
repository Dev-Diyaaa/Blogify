import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  const handleReset = async () => {
    try {
      const response = await axios.put(
  "http://localhost:5000/api/users/reset-password",
  {
    email,
    newPassword,
  }
);

if (response.data.user) {
  localStorage.setItem(
    "user",
    JSON.stringify(response.data.user)
  );

  alert(response.data.message);

  setEmail("");
  setNewPassword("");

  navigate("/profile");
} else {
  alert(response.data.message);

  navigate("/login");
}
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Password Reset Failed"
      );
    }
  };

  return (
    <div className="page-container">
      <div className="glow-box">

        <h1>Forgot Password</h1>

        <p style={{ marginBottom: "20px" }}>
          Enter your registered email and set a new password.
        </p>

        <input
          type="email"
          placeholder="Registered Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button onClick={handleReset}>
          Reset Password
        </button>

      </div>
    </div>
  );
}

export default ForgotPassword;