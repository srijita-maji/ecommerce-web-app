import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/signin", {
        email,
        password
      });

      alert("Login Successful!");

      // Save user data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("userRole", res.data.user.role);

      console.log("Login Response:", res.data);

      // Redirect based on user role
      if (res.data.user.role === "seller") {
        navigate("/seller/dashboard");
      } else {
        navigate("/products");
      }

    } catch (error) {
      alert(error.response?.data?.message || "Backend error or server not running");
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleLogin}>
        <h2 style={styles.title}>Login to GoGadget</h2>

        <input 
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <input 
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        {/* Forgot Password Link */}
        <div style={styles.forgotPassword}>
          <Link to="/forgot-password" style={styles.link}>
            Forgot Password?
          </Link>
        </div>

        <button type="submit" style={styles.button}>Login</button>

        <p style={styles.text}>
          Don't have an account? 
          <Link to="/register" style={styles.link}> Register</Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #4facfe, #00f2fe)"
  },

  form: {
    width: "350px",
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  title: {
    textAlign: "center",
    marginBottom: "10px"
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },

  forgotPassword: {
    textAlign: "right",
    fontSize: "13px",
    marginBottom: "10px"
  },

  button: {
    background: "#4facfe",
    color: "white",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer"
  },

  text: {
    textAlign: "center",
    fontSize: "14px"
  },

  link: {
    color: "#4facfe",
    fontWeight: "bold",
    cursor: "pointer",
    textDecoration: "none"
  }
};
