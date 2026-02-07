import { useState, useEffect } from "react";

export default function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    if (savedUser) {
      onLogin(savedUser);
    }
  }, [onLogin]);

  const getUsers = () => {
    return JSON.parse(localStorage.getItem("users")) || [];
  };

  const saveUsers = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
  };

  const handleSignup = () => {
    if (!username || !password) {
      setError("All fields are required");
      return;
    }

    const users = getUsers();
    const exists = users.find((u) => u.username === username);

    if (exists) {
      setError("User already exists");
      return;
    }

    users.push({ username, password });
    saveUsers(users);
    setError("Account created! Please login.");
    setIsSignup(false);
  };

  const handleLogin = () => {
    const users = getUsers();
    const validUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!validUser) {
      setError("Invalid username or password");
      return;
    }

    localStorage.setItem("loggedInUser", username);
    onLogin(username);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Task Manager</h1>
        <p style={styles.subtitle}>
          {isSignup ? "Create your account" : "Sign in to continue"}
        </p>

        <div style={styles.field}>
          <label style={styles.label}>Username</label>
          <input
            style={styles.input}
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <div style={styles.passBox}>
            <input
              style={styles.passInput}
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              style={styles.eyeBtn}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>
        </div>

        <button
          style={styles.mainBtn}
          onClick={isSignup ? handleSignup : handleLogin}
        >
          {isSignup ? "Create Account" : "Login"}
        </button>

        {error && <p style={styles.error}>{error}</p>}

        <p
          style={styles.switch}
          onClick={() => {
            setIsSignup(!isSignup);
            setError("");
          }}
        >
          {isSignup
            ? "Already have an account? Login"
            : "New user? Create an account"}
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    fontFamily: "Segoe UI, sans-serif",
  },

  card: {
    width: "350px",
    padding: "35px",
    borderRadius: "16px",
    background: "rgba(255, 255, 255, 0.95)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    textAlign: "center",
  },

  title: {
    marginBottom: "5px",
    color: "#2c5364",
    fontSize: "26px",
    fontWeight: "600",
  },

  subtitle: {
    marginBottom: "25px",
    color: "#555",
    fontSize: "14px",
  },

  field: {
    textAlign: "left",
    marginBottom: "15px",
  },

  label: {
    display: "block",
    marginBottom: "5px",
    fontSize: "13px",
    color: "#333",
  },

  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },

  passBox: {
    display: "flex",
  },

  passInput: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px 0 0 8px",
    border: "1px solid #ccc",
    outline: "none",
  },

  eyeBtn: {
    padding: "10px",
    borderRadius: "0 8px 8px 0",
    border: "1px solid #ccc",
    cursor: "pointer",
    background: "#eee",
  },

  mainBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(to right, #36d1dc, #5b86e5)",
    color: "white",
    fontSize: "15px",
    cursor: "pointer",
  },

  switch: {
    marginTop: "15px",
    fontSize: "13px",
    color: "#2c5364",
    cursor: "pointer",
  },

  error: {
    color: "red",
    fontSize: "13px",
    marginTop: "10px",
  },
};
