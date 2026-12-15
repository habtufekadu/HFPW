import { useState } from "react";

import "./Contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    // Demo only: this does not send an actual email yet.
    setSent(true);

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-heading">
        <h2>Let's Connect</h2>
        <p>
          Have an idea, a question, or something interesting to discuss? Feel
          free to reach out. I'm always open to learning, sharing ideas, and
          connecting with people.
        </p>
      </div>

      <div className="contact-container">
        {/* Contact Information */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>
            You can find me through these platforms or send me a message
            directly.
          </p>

          <div className="contact-detail">
            <span className="contact-icon">✉</span>
            <div>
              <h4>Email</h4>
              <a href="mailto:habtufekadu4@gmail.com">habtufekadu4@gmail.com</a>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-icon">⌘</span>
            <div>
              <h4>GitHub</h4>
              <a
                href="https://github.com/habtufekadu"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/habtufekadu
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-icon">⌖</span>
            <div>
              <h4>Location</h4>
              <p>Bahir Dar, Ethiopia</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-container">
          <h3>Send Me a Message</h3>

          <form onSubmit={handleSubmit} className="contact-form">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-email">Your Email</label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              rows="5"
              required
            />

            <button type="submit">Send Message →</button>
          </form>

          {sent && (
            <p className="success">
              This is currently a demo form. Email sending has not been
              connected yet. after we have learned about php, we will connect
              the form to send emails. Thank you for your patience.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
