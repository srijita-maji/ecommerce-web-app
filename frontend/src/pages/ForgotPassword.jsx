import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    alert(`Password reset link sent to: ${email}`);
    setEmail(""); // Clear input
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleReset}>
        <h2 style={styles.title}>Forgot Password</h2>
        <p style={styles.text}>
          Enter your email to receive a password reset link.
        </p>

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Send Reset Link
        </button>

        <p style={styles.text}>
          Remember your password? 
          <Link to="/login" style={styles.link}> Back to Login</Link>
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
  text: {
    textAlign: "center",
    fontSize: "14px"
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px"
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
  link: {
    color: "#4facfe",
    fontWeight: "bold",
    cursor: "pointer",
    textDecoration: "none"
  }
};
