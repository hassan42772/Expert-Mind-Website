import { useState } from "react";
import styles from "./Home.module.css";
import { ChevronDown } from "lucide-react";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "How do I find a tutor?",
      answer:
        "Simply go to the Find Tutor section, search by subject or class, and choose the tutor that matches your needs.",
    },
    {
      id: 2,
      question: "Are online classes available?",
      answer:
        "Yes, ExpertMind provides both online and home tuition options depending on your preference.",
    },
    {
      id: 3,
      question: "How much does tuition cost?",
      answer:
        "Fees depend on the tutor’s experience and subject. You can compare tutors before booking a session.",
    },
    {
      id: 4,
      question: "Can I become a tutor?",
      answer:
        "Yes, you can apply through the Become Tutor form and start teaching after approval.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.faqContainer}>
        
        {/* Heading */}
        <div className={styles.faqHeading}>
          <span>FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Find answers to common questions about ExpertMind platform.
          </p>
        </div>

        {/* Accordion */}
        <div className={styles.faqList}>
          {faqs.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.faqItem} ${
                activeIndex === index ? styles.active : ""
              }`}
              onClick={() => toggleFAQ(index)}
            >
              <div className={styles.faqQuestion}>
                <h3>{item.question}</h3>

                <ChevronDown
                  className={`${styles.icon} ${
                    activeIndex === index ? styles.rotate : ""
                  }`}
                />
              </div>

              <div className={styles.faqAnswer}>
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;