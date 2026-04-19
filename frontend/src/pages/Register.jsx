import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer"); // Default to customer
  
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/signup", {
        firstname,
        lastname,
        phoneno,
        email,
        password,
        role
      });

      alert(res.data.message || "Registration Successful!");
      navigate("/products");

    } catch (error) {
      alert(error.response?.data?.message || "Backend error occurred");
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleRegister}>
        <h2 style={styles.title}>Create GoGadget Account</h2>

        <input 
          placeholder="First Name"
          onChange={(e) => setFirstname(e.target.value)}
          required
          style={styles.input}
        />

        <input 
          placeholder="Last Name"
          onChange={(e) => setLastname(e.target.value)}
          required
          style={styles.input}
        />

        <input 
          placeholder="Phone Number"
          onChange={(e) => setPhoneno(e.target.value)}
          required
          style={styles.input}
        />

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

        <div style={styles.roleContainer}>
          <label style={styles.roleLabel}>I want to register as:</label>
          <div style={styles.radioGroup}>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                value="customer"
                checked={role === "customer"}
                onChange={(e) => setRole(e.target.value)}
                style={styles.radio}
              />
              <span>Customer (Buy Products)</span>
            </label>
            
            <label style={styles.radioLabel}>
              <input
                type="radio"
                value="seller"
                checked={role === "seller"}
                onChange={(e) => setRole(e.target.value)}
                style={styles.radio}
              />
              <span>Seller (Sell Products)</span>
            </label>
          </div>
        </div>

        <button type="submit" style={styles.button}>Register</button>

        <p style={styles.text}>
          Already have an account? 
          <Link to="/login" style={styles.link}> Login</Link>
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
    width: "400px",
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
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

  roleContainer: {
    marginTop: "5px",
    marginBottom: "5px"
  },

  roleLabel: {
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "8px",
    display: "block"
  },

  radioGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "8px"
  },

  radioLabel: {
    display: "flex",
    alignItems: "center",
    fontSize: "14px",
    cursor: "pointer",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #e0e0e0",
    transition: "all 0.2s"
  },

  radio: {
    marginRight: "8px",
    cursor: "pointer"
  },

  button: {
    background: "#4facfe",
    color: "white",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
  },

  text: {
    textAlign: "center",
    fontSize: "14px"
  },

  link: {
    color: "#4facfe",
    fontWeight: "bold",
    cursor: "pointer"
  }
};
