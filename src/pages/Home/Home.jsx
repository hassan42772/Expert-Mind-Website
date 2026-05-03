import styles from "./Home.module.css";
import { Link } from "react-router-dom";
import HeroImg from "../../assets/HeroImg.webp";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import PopularSubjects from "./PopularSubjects";
import Testimonials from "./Testimonials";
import BecomeTutor from "./BecomeTutor";
import FAQ from "./FAQ";

function Hero() {
  return (
    <>
    
   
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${HeroImg})` }}
    >
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          
     <span className={styles.tag}>#1 Tutor Finding Platform</span>
          <h1>
            Welcome to  <span>Expert Mind</span> 
          </h1>
         
          <p>
            ExpertMind helps students connect with professional tutors for
            online and home tuition. Whether you want to improve grades,
            prepare for exams, or learn new skills, we make learning simple,
            fast, and effective.
          </p>

          <div className={styles.buttons}>
            <Link to="/student-form" className={styles.primaryBtn}>
              Find a Tutor
            </Link>

            <Link to="/tutor-form" className={styles.secondaryBtn}>
              Become a Tutor
            </Link>
          </div>

          <div className={styles.stats}>
            <div>
              <h3>20+</h3>
              <p>Professional Tutors</p>
            </div>

            <div>
              <h3>100+</h3>
              <p>Active Students</p>
            </div>

            <div>
              <h3>24/7</h3>
              <p>Learning Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
      <Features/>
      <HowItWorks/>
      <PopularSubjects/>
      <Testimonials/>
      <BecomeTutor/>
      <FAQ/>
     </>
  );
}

export default Hero;