import emailjs from "@emailjs/browser";
import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { SectionHeading } from "../components/SectionHeading";

const contactInfo = [
  { label: "Email", value: "mselevatestudios@gmail.com" },
  { label: "Phone", value: "+1 (555) 987-4532" },
  {
    label: "Address",
    value: "University Area, Ahmedabad, Gujarat / Surat, Gujarat, India",
  },
];

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? "",
};

export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    tone: "success" | "error";
    message: string;
  } | null>(null);

  const isEmailConfigured = useMemo(() => {
    return Boolean(
      emailJsConfig.serviceId &&
        emailJsConfig.templateId &&
        emailJsConfig.publicKey,
    );
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isEmailConfigured) {
      setStatus({
        tone: "error",
        message:
          "Email service is not configured yet. Add your EmailJS keys in .env.local and try again.",
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setIsSubmitting(true);
    setStatus(null);

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          name,
          from_name: name,
          email,
          from_email: email,
          reply_to: email,
          subject,
          title: subject,
          message,
          to_email: contactInfo[0].value,
        },
        {
          publicKey: emailJsConfig.publicKey,
        },
      );

      setStatus({
        tone: "success",
        message:
          "Your message has been sent successfully. We will get back to you soon.",
      });
      form.reset();
    } catch {
      setStatus({
        tone: "error",
        message:
          "We could not send your message right now. Please try again in a moment.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="rounded-2xl border border-slate-200 bg-white p-8">
        <SectionHeading eyebrow="Contact" title="Tell us about your project" />
        <form
          className="mt-8 space-y-4"
          aria-label="Contact form"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none transition focus:border-brand-600"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none transition focus:border-brand-600"
            required
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none transition focus:border-brand-600"
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            rows={5}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none transition focus:border-brand-600"
            required
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </button>
          {status ? (
            <p
              className={`text-sm ${
                status.tone === "success"
                  ? "text-emerald-600"
                  : "text-rose-600"
              }`}
            >
              {status.message}
            </p>
          ) : null}
          {!isEmailConfigured ? (
            <p className="text-sm text-amber-600">
              Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and
              `VITE_EMAILJS_PUBLIC_KEY` in `.env.local` to activate the form.
            </p>
          ) : null}
        </form>
      </section>

      <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8">
        <h2 className="text-2xl font-semibold text-slate-900">
          Contact information
        </h2>
        <ul className="space-y-3 text-slate-600">
          {contactInfo.map((item) => (
            <li key={item.label}>
              <span className="font-semibold text-slate-900">
                {item.label}:{" "}
              </span>
              {item.value}
            </li>
          ))}
        </ul>
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <iframe
            title="Company location"
            src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d229.4849975071228!2d72.54416413579413!3d23.032584168081087!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1778581132130!5m2!1sen!2sin"
            className="h-64 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="flex gap-4 text-sm font-semibold text-brand-600">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand-700"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand-700"
          >
            Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
