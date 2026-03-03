import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (password === "admin123") {
      localStorage.setItem("user", username);
      navigate("/admin");
    } else if (password === "user123") {
      localStorage.setItem("user", username);
      navigate("/user");
    } else {
      setError("Invalid Password!");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card p-4 shadow-lg" style={{ width: "350px", borderRadius: "20px" }}>
        <h3 className="text-center mb-4">Login</h3>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin} className="btn btn-primary w-100">
          Login
        </button>

        <p className="text-danger text-center mt-3">{error}</p>
      </div>
    </div>
  );
}

export default Login;