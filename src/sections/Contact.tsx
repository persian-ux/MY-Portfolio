import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { MagneticButton } from "../components/MagneticButton";
import { GithubIcon, LinkedinIcon } from "../components/icons";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_STATE: FormState = { name: "", email: "", subject: "", message: "" };

type Errors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "success" | "error";

const CONTACT_LINKS = [
  { icon: Mail, label: "rb5212978@gmail.com", href: "mailto:rb5212978@gmail.com" },
  { icon: Phone, label: "0321 9972818", href: "tel:+923219972818" },
  { icon: MapPin, label: "Lahore, Pakistan", href: undefined },
];

const SOCIALS = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/persian-ux" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/rizwan-bhatti-091119284/" },
];

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Please add a subject.";
  if (!values.message.trim()) {
    errors.message = "Please write a short message.";
  } else if (values.message.trim().length < 12) {
    errors.message = "Your message seems a little short — add a few more details.";
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitting, setSubmitting] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setStatus("idle");
    setSendFailed(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      setSendFailed(false);
      return;
    }
    setSubmitting(true);
    setStatus("idle");
    setSendFailed(false);

    try {
      const res = await fetch("https://formsubmit.co/ajax/rb5212978@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          _subject: `Portfolio message from ${values.name} — ${values.subject}`,
          _replyto: values.email,
          _template: "table",
          _captcha: "false",
          _honey: "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string };
      if (res.ok && data.success === "true") {
        setStatus("success");
        setValues(INITIAL_STATE);
      } else {
        setStatus("error");
        setSendFailed(true);
      }
    } catch {
      setStatus("error");
      setSendFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36" aria-label="Contact">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="06" label="CONTACT" align="center" />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Let's Build Something <span className="text-gradient">Amazing</span>
          </h2>
          <p className="mt-4 text-white/55">
            Have a project, idea, or opportunity? Let's turn it into a powerful digital experience.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-10"
          >
            <div className="space-y-4">
              {CONTACT_LINKS.map((item) => (
                <div key={item.label} className="glass-panel flex items-center gap-4 rounded-xl p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-300">
                    <item.icon size={18} />
                  </span>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-medium text-white/80 transition-colors hover:text-white">
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-sm font-medium text-white/80">{item.label}</span>
                  )}
                </div>
              ))}
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/40">Find me online</p>
              <div className="flex gap-3">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="glass-panel grid h-11 w-11 place-items-center rounded-full text-white/70 transition-all duration-300 hover:-translate-y-1 hover:text-white"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            noValidate
            onSubmit={handleSubmit}
            className="glass-panel gradient-border rounded-2xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Name"
                id="name"
                value={values.name}
                onChange={handleChange("name")}
                error={errors.name}
                autoComplete="name"
              />
              <Field
                label="Email"
                id="email"
                type="email"
                value={values.email}
                onChange={handleChange("email")}
                error={errors.email}
                autoComplete="email"
              />
            </div>

            <div className="mt-5">
              <Field
                label="Subject"
                id="subject"
                value={values.subject}
                onChange={handleChange("subject")}
                error={errors.subject}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-white/50">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={values.message}
                onChange={handleChange("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-violet-400/60"
                placeholder="Tell me about your project or opportunity..."
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.p
                    key="success"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-2 text-sm text-emerald-400"
                  >
                    <CheckCircle2 size={16} /> Message sent — I'll get back to you soon.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-2 text-sm text-rose-400"
                  >
                    <AlertCircle size={16} />{" "}
                    {sendFailed
                      ? "Couldn't send your message — please try again in a moment."
                      : "Please fix the highlighted fields."}
                  </motion.p>
                )}
              </AnimatePresence>

              <MagneticButton type="submit" variant="primary" disabled={submitting} className="w-full sm:w-auto">
                {submitting ? "Sending..." : "Send Message"}
                {!submitting && <Send size={15} />}
              </MagneticButton>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}

function Field({ label, id, value, onChange, error, type = "text", autoComplete }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-white/50">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-violet-400/60"
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}
