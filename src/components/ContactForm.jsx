import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const initialState = { name: "", phone: "", email: "", requirement: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (!/^[0-9+\-\s()]{7,15}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.message.trim()) errors.message = "Tell us a little about what you need.";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // NOTE: wire this up to an email/backend service (e.g. Formspree,
      // a serverless function, or your own API) — currently front-end only.
      setSubmitted(true);
      setValues(initialState);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center gap-3 py-16 border border-line rounded-2xl bg-cream"
      >
        <CheckCircle2 className="w-10 h-10 text-gold-dim" strokeWidth={1.25} />
        <h3 className="font-display text-2xl text-ink">Enquiry Sent</h3>
        <p className="text-stone text-sm max-w-sm">
          Thank you for reaching out. Our team will get back to you shortly — for a quicker
          response, message us directly on WhatsApp.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-2 text-sm text-gold-dim underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Name" name="name" value={values.name} onChange={handleChange} error={errors.name} placeholder="Your full name" />
        <Field label="Phone Number" name="phone" value={values.phone} onChange={handleChange} error={errors.phone} placeholder="+91 00000 00000" />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Email" name="email" value={values.email} onChange={handleChange} error={errors.email} placeholder="you@example.com" />
        <Field label="Product / Requirement" name="requirement" value={values.requirement} onChange={handleChange} placeholder="e.g. Nike Air Sneakers, size 9" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-[11px] tracking-wide-label uppercase text-stone" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us what you're looking for..."
          className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm text-ink placeholder:text-stone-light focus:outline-none focus:ring-1 focus:ring-gold transition-colors resize-none ${
            errors.message ? "border-red-400" : "border-line focus:border-gold"
          }`}
        />
        {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
      </div>

      <button
        type="submit"
        className="mt-2 self-start flex items-center gap-2 bg-ink text-cream px-7 py-3.5 rounded-full text-sm tracking-wide hover:bg-gold-dim transition-colors duration-300"
      >
        Send Enquiry <Send className="w-4 h-4" strokeWidth={1.5} />
      </button>
    </form>
  );
}

function Field({ label, name, value, onChange, error, placeholder }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11px] tracking-wide-label uppercase text-stone" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm text-ink placeholder:text-stone-light focus:outline-none focus:ring-1 focus:ring-gold transition-colors ${
          error ? "border-red-400" : "border-line focus:border-gold"
        }`}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
