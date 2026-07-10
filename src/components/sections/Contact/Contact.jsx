import { useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

import styles from "./Contact.module.css";
import contactData from "./ContactData";

function Contact() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setResult("");

    const formData = new FormData(event.target);

    formData.append(
      "access_key",
      "5967218d-8806-40bf-99f7-2e14970cca7f"
    );

    formData.append("from_name", "Hiteshi Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("✅ Message sent successfully!");
        event.target.reset();
      } else {
        setResult("❌ Failed to send message. Please try again.");
      }
    } catch (error) {
      setResult("❌ Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <p className={styles.subtitle}>GET IN TOUCH</p>

        <h2 className={styles.title}>Let's Work Together</h2>

        <p className={styles.description}>
          I'm currently looking for Full Stack Developer, Backend Developer and
          Analyst opportunities. Whether you have a project, internship, or job
          opportunity, I'd love to hear from you.
        </p>

        {/* Contact Cards */}
        <div className={styles.contactGrid}>
          <a
            href={`mailto:${contactData.email}`}
            className={styles.card}
          >
            <FaEnvelope className={styles.icon} />
            <h3>Email</h3>
            <p>{contactData.email}</p>
          </a>

          <a
            href={contactData.linkedin}
            target="_blank"
            rel="noreferrer"
            className={styles.card}
          >
            <FaLinkedin className={styles.icon} />
            <h3>LinkedIn</h3>
            <p>Connect with me</p>
          </a>

          <a
            href={contactData.github}
            target="_blank"
            rel="noreferrer"
            className={styles.card}
          >
            <FaGithub className={styles.icon} />
            <h3>GitHub</h3>
            <p>View my repositories</p>
          </a>

          <div className={styles.card}>
            <FaMapMarkerAlt className={styles.icon} />
            <h3>Location</h3>
            <p>{contactData.location}</p>
          </div>
        </div>

        {/* Contact Form */}
        <form
          className={styles.contactForm}
          onSubmit={onSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Write your message..."
            required
          ></textarea>

          <button
            type="submit"
            className={styles.sendButton}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {result && (
            <p
              style={{
                marginTop: "1rem",
                textAlign: "center",
                fontWeight: "600",
              }}
            >
              {result}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;