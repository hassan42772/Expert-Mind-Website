import styles from "./Home.module.css";
import {
  Calculator,
  Atom,
  MonitorSmartphone,
  BookOpen,
  Languages,
  FlaskConical,
} from "lucide-react";

function PopularSubjects() {
  const subjects = [
    {
      id: 1,
      icon: <Calculator size={38} />,
      title: "Mathematics",
      tutors: "120+ Tutors",
    },

    {
      id: 2,
      icon: <Atom size={38} />,
      title: "Physics",
      tutors: "95+ Tutors",
    },

    {
      id: 3,
      icon: <FlaskConical size={38} />,
      title: "Chemistry",
      tutors: "80+ Tutors",
    },

    {
      id: 4,
      icon: <MonitorSmartphone size={38} />,
      title: "Computer Science",
      tutors: "150+ Tutors",
    },

    {
      id: 5,
      icon: <BookOpen size={38} />,
      title: "English",
      tutors: "100+ Tutors",
    },
    {
        id: 6,
        icon: <BookOpen size={38} />,
        title: "Biology",
        tutors: "70+ Tutors",
    }
    
  ];

  return (
    <section className={styles.subjects}>
      <div className={styles.subjectsContainer}>
        
        {/* Heading */}
        <div className={styles.subjectHeading}>
          <span>POPULAR SUBJECTS</span>

          <h2>Choose Your Learning Path</h2>

          <p>
            Explore the most in-demand subjects taught by our professional
            tutors and start improving your skills today.
          </p>
        </div>

        {/* Subject Cards */}
        <div className={styles.subjectGrid}>
          {subjects.map((subject) => (
            <div className={styles.subjectCard} key={subject.id}>
              
              <div className={styles.subjectIcon}>
                {subject.icon}
              </div>

              <h3>{subject.title}</h3>

              <p>{subject.tutors}</p>

              <button>Explore Subject</button>

              <div className={styles.subjectGlow}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularSubjects;