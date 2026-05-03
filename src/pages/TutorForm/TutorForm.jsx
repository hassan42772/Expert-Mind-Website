import { useState, useRef, useEffect } from "react";
import styles from "./TutorForm.module.css";
import emailjs from "emailjs-com";
import { supabase } from "../../supabase";

function TutorForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const formRef = useRef();

  const [formData, setFormData] = useState({
    fullName: "",
    gender: "",
    address: "",
    email: "",
    cnic: "",
    contactNumber: "",
    experience: "",
    currentCity: "",
    file: null,
  });

  // -------------------
  // HANDLE INPUT CHANGE
  // -------------------
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "cv_file") {
      setFormData((prev) => ({
        ...prev,
        file: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // -------------------
  // SUBMIT FORM
  // -------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {

      // CREATE UNIQUE FILE NAME
      const fileName = `${Date.now()}-${formData.file.name}`;

      // UPLOAD FILE TO SUPABASE
      const { error: uploadError } = await supabase.storage
        .from("cvs")
        .upload(fileName, formData.file);

      if (uploadError) {
        throw uploadError;
      }

      // GET PUBLIC FILE URL
      const { data } = supabase.storage
        .from("cvs")
        .getPublicUrl(fileName);

      const cvUrl = data.publicUrl;

      // SEND EMAIL
      await emailjs.send(
        "service_kgg0jmh",
        "template_3dfm2p6",
        {
          from_name: formData.fullName,
          from_email: formData.email,
          gender: formData.gender,
          cnic: formData.cnic,
          contact: formData.contactNumber,
          experience: formData.experience,
          city: formData.currentCity,
          address: formData.address,

          // SEND CV URL
          cv_link: cvUrl,
        },
        "eHqGU6Mvw2jYOdkVv"
      );

      // SUCCESS
      setStatus("success");

      // RESET FORM
      setFormData({
        fullName: "",
        gender: "",
        address: "",
        email: "",
        cnic: "",
        contactNumber: "",
        experience: "",
        currentCity: "",
        file: null,
      });

      formRef.current.reset();

    } catch (error) {
      console.log("Submit Error:", error);

      setStatus("error");
    }

    setLoading(false);
  };

  // -------------------
  // AUTO HIDE STATUS
  // -------------------
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 3000);

      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className={styles.container}>

      <form
        ref={formRef}
        className={styles.form}
        onSubmit={handleSubmit}
      >
        <h2>Apply as Tutor</h2>

        {/* STATUS */}
        {status && (
          <div
            className={
              status === "success"
                ? styles.successMsg
                : styles.errorMsg
            }
          >
            {status === "success"
              ? "🎉 Application submitted successfully!"
              : "❌ Failed to submit application!"}
          </div>
        )}

        <div className={styles.grid}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            value={formData.contactNumber}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="cnic"
            placeholder="CNIC"
            value={formData.cnic}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="experience"
            placeholder="Experience (years)"
            value={formData.experience}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="currentCity"
            placeholder="Current City"
            value={formData.currentCity}
            onChange={handleChange}
            required
          />

          {/* FILE UPLOAD */}
          <input
            type="file"
            name="cv_file"
            accept=".pdf,.doc,.docx"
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

        {/* FILE PREVIEW */}
        {formData.file && (
          <p style={{ color: "#94a3b8", marginTop: "10px" }}>
            Selected File: {formData.file.name}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>

      </form>
    </div>
  );
}

export default TutorForm;