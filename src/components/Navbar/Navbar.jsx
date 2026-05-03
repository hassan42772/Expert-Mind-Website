import styles from "./Navbar.module.css";
import { NavLink, Link } from "react-router-dom";
import logo from "../../assets/logo.webp";
import { useState, useEffect } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Hide navbar on scroll down and show on scroll up
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        // Scrolling Down
        setShowNavbar(false);
      } else {
        // Scrolling Up
        setShowNavbar(true);
      }

      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${styles.navbar} ${
        showNavbar ? styles.showNavbar : styles.hideNavbar
      }`}
    >
      <div className={styles.container}>
        
        <Link to="/" className={styles.logoSection}>
          <img src={logo} alt="logo" className={styles.logo} />

          <div className={styles.logoText}>
            <span>Expert</span>
            <span>Mind</span>
          </div>
        </Link>

        <ul className={styles.navLinks}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.active}`
                  : styles.navLink
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.active}`
                  : styles.navLink
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.active}`
                  : styles.navLink
              }
            >
              Contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.active}`
                  : styles.navLink
              }
            >
              Serving Areas
            </NavLink>
          </li>
        </ul>

        <div className={styles.buttons}>
          <Link to="/student-form" className={styles.primaryBtn}>
            Find Tutor
          </Link>

          <Link to="/tutor-form" className={styles.secondaryBtn}>
            Apply As Tutor
          </Link>
        </div>

        <button className={styles.menuBtn} onClick={toggleMenu}>
          <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
      </div>

      <div
        className={`${styles.mobileMenu} ${
          isOpen ? styles.showMenu : ""
        }`}
      >
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? `${styles.mobileLink} ${styles.active}`
              : styles.mobileLink
          }
          onClick={() => setIsOpen(false)}
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? `${styles.mobileLink} ${styles.active}`
              : styles.mobileLink
          }
          onClick={() => setIsOpen(false)}
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? `${styles.mobileLink} ${styles.active}`
              : styles.mobileLink
          }
          onClick={() => setIsOpen(false)}
        >
          Contact
        </NavLink>

        <NavLink
          to="/services"
          className={({ isActive }) =>
            isActive
              ? `${styles.mobileLink} ${styles.active}`
              : styles.mobileLink
          }
          onClick={() => setIsOpen(false)}
        >
          Serving Areas
        </NavLink>

        <Link
          to="/student-form"
          className={styles.mobileBtn}
          onClick={() => setIsOpen(false)}
        >
          Find Tutor
        </Link>

        <Link
          to="/tutor-form"
          className={styles.mobileBtnOutline}
          onClick={() => setIsOpen(false)}
        >
          Apply As Tutor
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;