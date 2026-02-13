import { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
import "./Login.css";


function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/login", form);
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  };

  return (
    <div className="login-wrapper">
  <div className="login-card">
    <h2>Sign In</h2>
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email Address"
        onChange={(e) => setForm({...form, email: e.target.value})}
        required
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({...form, password: e.target.value})}
        required
      />

      <button type="submit">Login</button>
    </form>
  </div>
</div>

  );
}

export default Login;
