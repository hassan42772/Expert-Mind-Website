import styles from "./About.module.css";
import CEOImg from "../../assets/ceo.webp";

function About() {
  return (
    <section className={styles.about}>

      {/* HEADER */}
      <div className={styles.header}>
        <h1>
          About <span>ExpertMind</span>
        </h1>

        <p>
          We are building Pakistan’s leading tutor-student platform to make
          learning accessible, affordable, and effective for everyone.
        </p>
      </div>

      <div className={styles.container}>

        {/* LEFT CONTENT */}
        <div className={styles.content}>
          <h2>Our Mission</h2>

          <p>
            ExpertMind connects students with verified tutors to improve
            learning quality and academic performance through personalized
            education.
          </p>

          <p>
            We believe every student deserves the right guidance, and every
            tutor deserves the right platform to teach and grow.
          </p>

          {/* STATS */}
          <div className={styles.stats}>
            <div>
              <h3>50+</h3>
              <p>Tutors</p>
            </div>

            <div>
              <h3>100+</h3>
              <p>Students</p>
            </div>

            <div>
              <h3>20+</h3>
              <p>Subjects</p>
            </div>
          </div>
        </div>

        {/* CEO CARD */}
        <div className={styles.ceoCard}>
          <div className={styles.ceoImage}>
            <img src={CEOImg} alt="CEO" />
          </div>

          <h3>Rana Waleed</h3>
          <span>Founder & CEO</span>

          <p>
            “Our vision is to make quality education accessible for every student,
            everywhere.”
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;