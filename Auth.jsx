// Auth.jsx — Module 1: User Authentication (Login / Register)
import { useState } from "react";

// Hardcoded users for demo (normally stored in a database)
const USERS = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "user1", password: "pass1",   role: "user"  },
];

export default function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm]             = useState({ username: "", password: "", role: "user" });
  const [error, setError]           = useState("");

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (!form.username || !form.password) return setError("Fill all fields");

    if (isRegister) {
      // Registration: add to in-memory users list
      USERS.push({ username: form.username, password: form.password, role: form.role });
      setError("Registered! Please login.");
      setIsRegister(false);
      return;
    }

    // Login: check credentials
    const user = USERS.find(
      (u) => u.username === form.username && u.password === form.password
    );
    if (!user) return setError("Invalid credentials");

    // Store session (JWT would replace this in production)
    localStorage.setItem("session", JSON.stringify(user));
    onLogin(user);
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>🍽️ Hotel Restaurant</h2>
        <h3 style={styles.sub}>{isRegister ? "Create Account" : "Sign In"}</h3>

        <input style={styles.input} name="username" placeholder="Username"
          value={form.username} onChange={handle} />
        <input style={styles.input} name="password" placeholder="Password"
          type="password" value={form.password} onChange={handle} />

        {isRegister && (
          <select style={styles.input} name="role" value={form.role} onChange={handle}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        )}

        {error && <p style={styles.error}>{error}</p>}

        <button style={styles.btn} onClick={submit}>
          {isRegister ? "Register" : "Login"}
        </button>
        <p style={styles.toggle} onClick={() => { setIsRegister(!isRegister); setError(""); }}>
          {isRegister ? "Already have an account? Login" : "New user? Register"}
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display:"flex", justifyContent:"center", alignItems:"center", minHeight:"100vh", background:"#1a1a2e" },
  card:    { background:"#16213e", padding:"2rem", borderRadius:"12px", width:"320px", color:"#fff" },
  title:   { textAlign:"center", marginBottom:"0.25rem", fontSize:"1.4rem" },
  sub:     { textAlign:"center", marginBottom:"1rem", color:"#a0aec0", fontWeight:"normal" },
  input:   { width:"100%", padding:"0.6rem", marginBottom:"0.75rem", borderRadius:"6px",
              border:"1px solid #2d3748", background:"#0f3460", color:"#fff", boxSizing:"border-box" },
  btn:     { width:"100%", padding:"0.75rem", background:"#e94560", color:"#fff",
              border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"bold" },
  error:   { color:"#fc8181", fontSize:"0.85rem", marginBottom:"0.5rem" },
  toggle:  { textAlign:"center", marginTop:"1rem", color:"#a0aec0", cursor:"pointer", fontSize:"0.85rem" },
};
