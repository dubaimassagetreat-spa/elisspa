import { useEffect, useState } from 'react';
import { site, waLink } from '../site.js';

// "Book Now" opens the same choice as on the WordPress site: call, WhatsApp,
// Snapchat or Telegram. No server is needed.
export function BookModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Book an appointment" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" onClick={onClose}>×</button>
        <h2 className="eyebrow">book an appointment</h2>
        <div className="book-links">
          <a className="btn" href={`tel:${site.phone}`}>Call Us</a>
          <a className="btn" href={waLink()} target="_blank" rel="noopener">What's App</a>
          <a className="btn btn-line" href={site.snapchat} target="_blank" rel="noopener">Snapchat</a>
          <a className="btn btn-line" href={site.telegram} target="_blank" rel="noopener">Telegram</a>
        </div>
        <p className="modal-note">
          <a href={site.mapLink} target="_blank" rel="noopener">{site.address}</a>
        </p>
      </div>
    </div>
  );
}

export function BookButton({ className = 'btn', children = 'Book Now' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{children}</button>
      {open && <BookModal onClose={() => setOpen(false)} />}
    </>
  );
}

const field = (form, name) => (form.elements[name]?.value || '').trim();

// The WordPress form (Fluent Forms) is replaced by a form that opens WhatsApp
// with the message pre-filled.
export function FeedbackForm() {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const text = [
      'Complaints & Suggestions',
      `Name: ${field(f, 'first_name')} ${field(f, 'last_name')}`.trim(),
      `Email: ${field(f, 'email')}`,
      `Subject: ${field(f, 'subject')}`,
      `Message: ${field(f, 'message')}`,
    ].join('\n');
    window.open(waLink(text), '_blank', 'noopener');
    setSent(true);
    f.reset();
  };
  return (
    <form className="form" onSubmit={submit}>
      <label>
        First Name
        <input name="first_name" autoComplete="given-name" placeholder="First Name" />
      </label>
      <label>
        Last Name
        <input name="last_name" autoComplete="family-name" placeholder="Last Name" />
      </label>
      <label>
        Email *
        <input name="email" type="email" required autoComplete="email" placeholder="Email Address" />
      </label>
      <label>
        Subject
        <input name="subject" placeholder="Subject" />
      </label>
      <label className="full">
        Message *
        <textarea name="message" rows="4" required placeholder="Your Message" />
      </label>
      <button className="btn full" type="submit">Submit Form</button>
      {sent && <p className="form-ok full">Thank you! Your message opens in WhatsApp — press send to deliver it.</p>}
    </form>
  );
}
