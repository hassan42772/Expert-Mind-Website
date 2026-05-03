import styles from "./Home.module.css";
import { Search, CalendarCheck, GraduationCap } from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      id: 1,
      icon: <Search size={42} />,
      title: "Find a Tutor",
      desc: "Search professional tutors by subject, class, or learning goals easily.",
    },

    {
      id: 2,
      icon: <CalendarCheck size={42} />,
      title: "Book a Session",
      desc: "Schedule online or home tuition sessions according to your preferred time.",
    },

    {
      id: 3,
      icon: <GraduationCap size={42} />,
      title: "Start Learning",
      desc: "Learn with personalized guidance and improve your academic performance.",
    },
  ];

  return (
    <section className={styles.howItWorks}>
      <div className={styles.howContainer}>
        {/* Heading */}
        <div className={styles.howHeading}>
          <span>HOW IT WORKS</span>

          <h2>Start Learning in 3 Easy Steps</h2>

          <p>
            ExpertMind makes it simple for students to connect with experienced
            tutors and begin their learning journey quickly.
          </p>
        </div>

        {/* Steps */}
        <div className={styles.stepsGrid}>
          {steps.map((step) => (
            <div className={styles.stepCard} key={step.id}>
              <div className={styles.stepNumber}>
                0{step.id}
              </div>

              <div className={styles.iconBox}>
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.desc}</p>

              <div className={styles.cardGlow}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;