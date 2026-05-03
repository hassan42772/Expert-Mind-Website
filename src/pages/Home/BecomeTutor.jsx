import styles from "./Home.module.css";
import { Link } from "react-router-dom";
import BecomeAtutor from "../../assets/BecomeAtutor.webp";

function BecomeTutor() {
  return (
    <section className={styles.becomeTutor}>
      <div className={styles.becomeContainer}>
        
        {/* LEFT CONTENT */}
        <div className={styles.becomeContent}>
          <span>JOIN AS A TUTOR</span>

          <h2>
            Share Your Knowledge & Earn by Teaching Students Online
          </h2>

          <p>
            Become part of ExpertMind and connect with students looking for
            expert guidance. Teach online or home tuition, grow your career,
            and make a real impact in students’ lives.
          </p>

          <div className={styles.becomeButtons}>
            <Link to="/tutor-form" className={styles.becomeBtn}>
              Become a Tutor
            </Link>

            <Link to="/student-form" className={styles.outlineBtn}>
              Find a Tutor
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className={styles.becomeImage}>
          <img
            src={BecomeAtutor}
            alt="Tutor"
          />

          <div className={styles.floatingCard}>
            <h3>500+</h3>
            <p>Active Tutors</p>
          </div>
        </div>
      </div>

      {/* BACKGROUND GLOW */}
      <div className={styles.bgGlowOne}></div>
      <div className={styles.bgGlowTwo}></div>
    </section>
  );
}

export default BecomeTutor;