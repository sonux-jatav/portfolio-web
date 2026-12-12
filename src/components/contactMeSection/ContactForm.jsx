import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef();
  const lastSentAt = useRef(0);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [errors, setErrors] = useState({});

  const sendEmail = async (event) => {
    event.preventDefault();
    setStatus({ type: "idle", message: "" });

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const name = formData.get("from_name").trim();
    const email = formData.get("from_email").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();
    const nextErrors = {};

    if (!name) nextErrors.from_name = "Enter your full name.";
    if (!email) {
      nextErrors.from_email = "Enter your email address.";
    } else if (!formElement.elements.from_email.validity.valid) {
      nextErrors.from_email = "Enter a valid email address.";
    }
    if (!subject) nextErrors.subject = "Enter a subject.";
    if (!message) nextErrors.message = "Enter a message.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      formElement.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    if (formData.get("website")) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message:
          "The contact form is not configured yet. Please use the email address shown on this page for now.",
      });
      return;
    }

    if (Date.now() - lastSentAt.current < 1000) {
      setStatus({
        type: "error",
        message: "Please wait a moment before sending another message.",
      });
      return;
    }

    setIsSending(true);
    try {
      await emailjs.sendForm(serviceId, templateId, form.current, { publicKey });
      lastSentAt.current = Date.now();
      formElement.reset();
      setErrors({});
      setStatus({ type: "success", message: "Your message has been sent." });
    } catch {
      setStatus({
        type: "error",
        message:
          "Your message could not be sent. Please try again later or email me directly.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[700px] min-w-0">
      {status.message && (
        <p
          role={status.type === "error" ? "alert" : "status"}
          aria-live={status.type === "error" ? "assertive" : "polite"}
          className={`mb-4 text-sm leading-relaxed ${
            status.type === "success" ? "text-cyan-200" : "text-orange-200"
          }`}
        >
          {status.message}
        </p>
      )}
      <form
        ref={form}
        onSubmit={sendEmail}
        noValidate
        className="flex w-full min-w-0 flex-col gap-4"
      >
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="min-w-0">
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-gray-100">
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="from_name"
            placeholder="Your full name"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={Boolean(errors.from_name)}
            aria-describedby={errors.from_name ? "contact-name-error" : undefined}
            className="h-12 w-full min-w-0 rounded-lg border border-white/20 bg-lightBrown px-3 text-base outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
          />
          {errors.from_name && <p id="contact-name-error" className="mt-1 text-sm text-orange-200">{errors.from_name}</p>}
        </div>

        <div className="min-w-0">
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-gray-100">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            name="from_email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            maxLength={254}
            aria-invalid={Boolean(errors.from_email)}
            aria-describedby={errors.from_email ? "contact-email-error" : undefined}
            className="h-12 w-full min-w-0 rounded-lg border border-white/20 bg-lightBrown px-3 text-base outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
          />
          {errors.from_email && <p id="contact-email-error" className="mt-1 text-sm text-orange-200">{errors.from_email}</p>}
        </div>

        <div className="min-w-0">
          <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-gray-100">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            placeholder="Your subject"
            required
            maxLength={150}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className="h-12 w-full min-w-0 rounded-lg border border-white/20 bg-lightBrown px-3 text-base outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
          />
          {errors.subject && <p id="contact-subject-error" className="mt-1 text-sm text-orange-200">{errors.subject}</p>}
        </div>

        <div className="min-w-0">
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-gray-100">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="6"
            maxLength={5000}
            placeholder="Write your message"
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className="w-full min-w-0 resize-y rounded-lg border border-white/20 bg-lightBrown p-3 text-base leading-relaxed outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
          />
          {errors.message && <p id="contact-message-error" className="mt-1 text-sm text-orange-200">{errors.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSending}
          aria-busy={isSending}
          className="min-h-12 w-full rounded-lg border border-cyan bg-cyan px-4 py-3 text-base font-bold text-white transition-colors duration-300 hover:bg-darkCyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan disabled:cursor-wait disabled:opacity-60 sm:text-lg"
        >
          {isSending ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
