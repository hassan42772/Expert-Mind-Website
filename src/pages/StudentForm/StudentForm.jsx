import { useState, useEffect } from "react";
import styles from "./StudentForm.module.css";
import emailjs from "emailjs-com";

function StudentForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    class: "",
    subject: "",
    email: "",
    contactNumber: "",
    requirement: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.send(
        "service_fxn387b",
        "template_k1e5gw9",
        {
          from_name: formData.fullName,
          from_email: formData.email,
          class_name: formData.class,
          subject: formData.subject,
          contact: formData.contactNumber,
          address: formData.address,
          requirement: formData.requirement,
        },
        "ptUudL-4a2lank0kQ"
      );

      setStatus("success");

      setFormData({
        fullName: "",
        address: "",
        class: "",
        subject: "",
        email: "",
        contactNumber: "",
        requirement: "",
      });

    } catch (error) {
      console.log(error);
      setStatus("error");
    }

    setLoading(false);
  };

  // auto hide message
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className={styles.container}>

      <form className={styles.form} onSubmit={handleSubmit}>

        <h2>Find a Tutor</h2>
        <p>Fill the form below to get matched with the best tutor</p>

       

        <div className={styles.grid}>

          <input
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="contactNumber"
            placeholder="Contact Number"
            value={formData.contactNumber}
            onChange={handleChange}
            required
          />

          <input
            name="class"
            placeholder="Class (e.g. 10th, BSCS)"
            value={formData.class}
            onChange={handleChange}
            required
          />

          <input
            name="subject"
            placeholder="Subject Needed"
            value={formData.subject}
            onChange={handleChange}
            required
          />

        </div>

        <textarea
          name="address"
          placeholder="Full Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <textarea
          name="requirement"
          placeholder="Your Requirement"
          value={formData.requirement}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {loading ? "Submitting..." : "Submit Request"}
        </button>
 {/* STATUS MESSAGE */}
        {status && (
          <div
            className={
              status === "success"
                ? styles.successMsg
                : styles.errorMsg
            }
          >
            {status === "success"
              ? "🎉 Request submitted successfully!"
              : "❌ Failed to send request. Try again!"}
          </div>
        )}
      </form>

    </div>
  );
}

export default StudentForm;