import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Brand Section */}
        <div className={styles.brand}>
          <h2>ExpertMind</h2>
          <p>
            Connecting students with expert tutors to make learning simple,
            fast, and effective.
          </p>
        </div>

        {/* Links */}
        <div className={styles.links}>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/services">Serving Areas</Link>
        </div>

        {/* Services */}
        <div className={styles.links}>
          <h3>Services</h3>
          <Link to="/student-form">Find Tutor</Link>
          <Link to="/tutor-form">Become Tutor</Link>
        </div>

        {/* Social */}
        <div className={styles.social}>
          <h3>Follow Us</h3>
          <div className={styles.icons}>
            <a href="#"><i className="fa-brands fa-facebook"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
            <a href="#"><i className="fa-brands fa-linkedin"></i></a>
            <a href="#"><i className="fa-brands fa-github"></i></a>
          </div>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} ExpertMind. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;