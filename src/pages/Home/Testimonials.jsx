import styles from "./Home.module.css";
import { Star } from "lucide-react";

function Testimonials() {
  const reviews = [
    {
      id: 1,
      image:
        "https://randomuser.me/api/portraits/lego/2.jpg",
      name: "Ayesha Khan",
      role: "ICS Student",
      review:
        "ExpertMind helped me find an amazing math tutor. My grades improved within just a few weeks.",
    },

    {
      id: 2,
      image:
        "https://randomuser.me/api/portraits/lego/0.jpg",
      name: "Ali Hassan",
      role: "BSCS Student",
      review:
        "The online classes were smooth and professional. I learned web development very effectively.",
    },

    {
      id: 3,
      image:
        "https://randomuser.me/api/portraits/lego/3.jpg",
      name: "Fatima Noor",
      role: "FSc Student",
      review:
        "The tutors are very friendly and experienced. Highly recommended for students who want personal guidance.",
    },
  ];

  return (
    <section className={styles.testimonials}>
      <div className={styles.testimonialContainer}>
        
        {/* Heading */}
        <div className={styles.testimonialHeading}>
          <span>TESTIMONIALS</span>

          <h2>What Students Say About Us</h2>

          <p>
            Hear from students who improved their learning experience with
            ExpertMind and achieved better academic results.
          </p>
        </div>

        {/* Cards */}
        <div className={styles.reviewGrid}>
          {reviews.map((item) => (
            <div className={styles.reviewCard} key={item.id}>
              
              {/* Glow */}
              <div className={styles.reviewGlow}></div>

              {/* Top */}
              <div className={styles.reviewTop}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <span>{item.role}</span>
                </div>
              </div>

              {/* Stars */}
              <div className={styles.stars}>
                <Star fill="currentColor" size={18} />
                <Star fill="currentColor" size={18} />
                <Star fill="currentColor" size={18} />
                <Star fill="currentColor" size={18} />
                <Star fill="currentColor" size={18} />
              </div>

              {/* Review */}
              <p className={styles.reviewText}>
                "{item.review}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;