import { useRef, useState, useEffect } from "react";
import emailjs from "emailjs-com";
import styles from "./Contact.module.css";
import { Phone, Mail, MapPin } from "lucide-react";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_zlujfwk",
        "template_y6ad4ws",
        form.current,
        "ptUudL-4a2lank0kQ"
      )
      .then(() => {
        setStatus("Message sent successfully!");
        form.current.reset();
      })
      .catch(() => {
        setStatus("Failed to send message. Please try again.");
      });
  };

  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className={styles.contact}>

      {/* LEFT SIDE */}
      <div className={styles.info}>
        <span>CONTACT US</span>

        <h1>Let’s Build Your Learning Journey</h1>

        <p>
          Have questions or need help finding the right tutor? Our team is
          here to support you anytime.
        </p>

        <div className={styles.details}>
          <div className={styles.detailItem}>
            <Phone size={20} />
            <span>+92 308 5936366</span>
          </div>

          <div className={styles.detailItem}>
            <Mail size={20} />
            <span>Waleedkhanphd@gmail.com</span>
          </div>

          <div className={styles.detailItem}>
            <MapPin size={20} />
            <span>Lahore, Pakistan</span>
          </div>
        </div>
      </div>

      {/* FORM */}
      <div className={styles.formBox}>
        <h2>Send Message</h2>

        <form ref={form} onSubmit={handleSubmit}>
          <input type="text" name="from_name" placeholder="Your Name" required />
          <input type="email" name="from_email" placeholder="Your Email" required />
          <textarea name="message" rows="5" placeholder="Your Message" required />

          <button type="submit">Send Message</button>

          {status && <p className={styles.status}>{status}</p>}
        </form>
      </div>

    </div>
  );
}

export default Contact;