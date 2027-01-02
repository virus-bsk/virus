import { useState } from "react";
import EmailContactModal from "../components/EmailContactModal";
import "./ContactReference.css";

function Contact() {
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  return (
    <>
      <main className="contact-reference-page">
        <section className="contact-reference-hero">
          <div className="contact-reference-copy">
            <span className="contact-reference-eyebrow">✉️ Get in touch</span>
            <h1>
              Let&apos;s build your
              <span> learning journey</span>
            </h1>
            <p>
              Have a question about a course, interview preparation, account
              access, or a 1:1 session? Reach out and we&apos;ll help you choose
              the right next step.
            </p>
            <div className="contact-reference-actions">
              <button
                type="button"
                className="contact-reference-primary"
                onClick={() => setEmailModalOpen(true)}
              >
                Send an Email
              </button>
              <a
                className="contact-reference-secondary"
                href="https://topmate.io/venkatesh_bharath"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a 1:1 Call
              </a>
            </div>
          </div>
          <aside className="contact-reference-status" aria-label="Support status">
            <span className="contact-reference-status-dot" />
            <div>
              <strong>Support is available</strong>
              <p>Questions, course guidance, account help and 1:1 sessions.</p>
            </div>
          </aside>
        </section>

        <section className="contact-reference-grid" aria-label="Contact options">
          <article className="contact-reference-card">
            <span className="contact-reference-icon">✉️</span>
            <h2>Email Support</h2>
            <p>Send a message directly to the BSK Coding support team.</p>
            <button type="button" onClick={() => setEmailModalOpen(true)}>
              support@bskcoding.com
            </button>
          </article>

          <article className="contact-reference-card">
            <span className="contact-reference-icon">📍</span>
            <h2>Location</h2>
            <p>Virtual learning support, based in Kuppam, Chittoor, Andhra Pradesh.</p>
            <span className="contact-reference-muted">Available online</span>
          </article>

          <article className="contact-reference-card">
            <span className="contact-reference-icon">💼</span>
            <h2>LinkedIn</h2>
            <p>Follow BSK Coding for updates, learning content and announcements.</p>
            <a
              href="https://www.linkedin.com/company/bsk-coding/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open BSK Coding
            </a>
          </article>

          <article className="contact-reference-card">
            <span className="contact-reference-icon">📞</span>
            <h2>1:1 Call</h2>
            <p>Book a personal session for learning guidance and career direction.</p>
            <a
              href="https://topmate.io/venkatesh_bharath"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Topmate
            </a>
          </article>
        </section>
      </main>

      <EmailContactModal
        isOpen={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
      />
    </>
  );
}

export default Contact;
