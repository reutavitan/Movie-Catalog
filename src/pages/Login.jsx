import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [name, setName] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogin() {
    if (!name.trim()) return;

    login(name);

    const destination = location.state?.from?.pathname || "/movies";
    navigate(destination, { replace: true });
  }

  return (
    <div>
      <h1>Login</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleLogin}>Connect</button>
    </div>
  );
}

export default Login;