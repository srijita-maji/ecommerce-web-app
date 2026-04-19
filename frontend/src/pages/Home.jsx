import { Link } from "react-router-dom";
import logo from "../assets/images/GoGadget.png";
import ProductCarousel from "../components/ProductCarousel";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div style={styles.hero}>
        <img src={logo} style={styles.logo} alt="GoGadget Logo" />
        <h1 style={styles.title}>Welcome to GoGadget</h1>
        <p style={styles.p}>Best gadgets at best prices</p>
        <Link to="/products" style={{ textDecoration: 'none' }}>
          <button style={styles.btn}>Shop Now</button>
        </Link>
      </div>

      {/* PRODUCT CAROUSEL */}
      <ProductCarousel />

   

      {/* WHY CHOOSE US */}
      <div style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>Why Shop With Us?</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🚚</div>
            <h3>Free Shipping</h3>
            <p>On all orders above $50</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🔒</div>
            <h3>Secure Payment</h3>
            <p>100% secure checkout</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>↩️</div>
            <h3>Easy Returns</h3>
            <p>30-day return policy</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⭐</div>
            <h3>Best Quality</h3>
            <p>Top-rated products</p>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  hero: {
    width: "100vw",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #1361de, #60bde8)",
    color: "white",
    textAlign: "center",
  },

  logo: {
    width: "260px",
    marginBottom: "15px",
    borderRadius: "70px"
  },

  title: {
    fontFamily: "'Bangers', cursive",
    fontSize: "40px",
    fontWeight: "700",
    letterSpacing: "1px",
  },

  p: {
    fontFamily: "'Baloo 2', cursive",
    fontSize: "15px",
    fontWeight: "300",
    letterSpacing: "1px",
    marginTop: "5px",
  },

  btn: {
    padding: "12px 30px",
    border: "none",
    background: "pink",
    fontWeight: "bold",
    borderRadius: "15px",
    cursor: "pointer",
    marginTop: "15px",
  },

  offerBanner: {
    padding: "50px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    textAlign: "center",
  },

  offerTitle: {
    fontSize: "36px",
    fontWeight: "bold",
    marginBottom: "15px",
  },

  offerText: {
    fontSize: "18px",
    marginBottom: "25px",
  },

  offerBtn: {
    padding: "15px 40px",
    fontSize: "16px",
    fontWeight: "bold",
    background: "#ffd700",
    color: "#333",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  featuresSection: {
    padding: "60px 20px",
    background: "white",
    textAlign: "center",
  },

  sectionTitle: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "40px",
    color: "#333",
  },

  featuresGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
    maxWidth: "1200px",
    margin: "0 auto",
  },

  featureCard: {
    flex: "0 0 250px",
    padding: "30px 20px",
    borderRadius: "10px",
    background: "#f8f9fa",
    transition: "all 0.3s ease",
  },

  featureIcon: {
    fontSize: "50px",
    marginBottom: "15px",
  },
};