import styles from "./Home.module.css";
import First from  "../../assets/First.webp";
import Second from  "../../assets/Second.webp";
import Third from  "../../assets/Third.webp";
import Fourth from  "../../assets/Fourth.webp";

function Features() {
  const features = [
    {
      id: 1,
      image: First,
      title: "Expert Tutors",
      desc: "Learn from highly qualified and experienced tutors for every subject.",
    },

    {
      id: 2,
      image: Second,
      title: "2-Days Free Trial",
      desc: "Free Trial Classes give chance to students to find best tutor match because only a compatible tutor can understand the student well and raise his level to the best.",
    },

    {
      id: 3,
      image: Third,
      title: "Affordale Fee",
      desc: "Our Tutors charge reasonable fee to provide chance to maximum students to get benefits by availing individual coaching - the most effective learning.",
    },

    {
      id: 4,
      image: Fourth,
      title: "Career Growth",
      desc: "Build confidence, prepare for exams, and achieve your academic goals.",
    },
  ];

  return (
    <section className={styles.features}>
      <div className={styles.featuresContainer}>
        <div className={styles.heading}>
          <span>WHY CHOOSE US</span>

          <h2>Modern Learning Experience</h2>

          <p>
            Discover a smarter way to connect with tutors and improve your
            learning journey with ExpertMind.
          </p>
        </div>

        <div className={styles.cardGrid}>
          {features.map((item) => (
            <div className={styles.featureCard} key={item.id}>
              <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.title} />
              </div>

              <div className={styles.cardContent}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>

              <div className={styles.glow}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;