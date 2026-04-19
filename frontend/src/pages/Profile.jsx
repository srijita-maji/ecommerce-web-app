import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Profile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete your account?"
    );

    if (!confirmDelete) return;

    const password = prompt("Enter your password to confirm deletion:");

    if (!password) {
      alert("Password is required to delete account.");
      return;
    }

    try {
      setLoading(true);

     const token = localStorage.getItem("token");

    const res = await api.delete("/delete-account", {
    headers: {
    Authorization: `Bearer ${token}`
  },
  data: { password }
});



      alert(res.data.message);

      localStorage.clear();
      navigate("/login");

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Delete failed");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "60px", maxWidth: "500px", margin: "auto" }}>
      <h2>My Profile</h2>

      <button
        onClick={handleLogout}
        style={{
          background: "#333",
          color: "white",
          padding: "15px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          marginTop: "20px",
          width: "100%"
        }}
      >
        Logout
      </button>

      <button 
        onClick={handleDelete}
        disabled={loading}
        style={{
          background: "red",
          color: "white",
          padding: "15px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          marginTop: "12px",
          width: "100%",
          opacity: loading ? 0.6 : 1
        }}
      >
        {loading ? "Deleting..." : "Delete My Account"}
      </button>
    </div>
  );
}

