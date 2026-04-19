export default function Footer() {
  return (
    <footer style={styles.footer}>
      <h3 style={styles.logo}>GoGadget</h3>

      <p style={styles.text}>
        Your one-stop shop for the best gadgets at best prices.
      </p>

      <div style={styles.links}>
        <p>About</p>
        <p>Contact</p>
        <p>Privacy Policy</p>
      </div>

      <p style={styles.copy}>
        © 2026 GoGadget. All rights reserved.
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#08509c",
    color: "white",
    padding: "30px",
    textAlign: "center",
    marginTop: "40px"
  },

  logo: {
    fontSize: "22px",
    marginBottom: "10px"
  },

  text: {
    fontSize: "14px",
    marginBottom: "15px"
  },

  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "15px",
    cursor: "pointer"
  },

  copy: {
    fontSize: "12px",
    opacity: 0.8
  }
};
