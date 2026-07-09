import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaTwitter,
} from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      newErrors.email = "Enter a valid email.";
    }

    if (!form.subject.trim()) {
      newErrors.subject = "Subject is required.";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message cannot be empty.";
    } else if (form.message.length < 15) {
      newErrors.message = "Message should be at least 15 characters.";
    }

    return newErrors;
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const [errors, setErrors] = useState({});

  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="bg-slate-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="text-center mb-16">
          <span className="uppercase tracking-widest text-cyan-400">
            Contact
          </span>

          <h2 className="text-4xl font-bold text-white mt-4">
            Let's Build Something Amazing
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Fill out the form and
            our team will get back to you shortly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex items-center gap-5">
              <div className="bg-cyan-500/10 p-4 rounded-xl">
                <FaEnvelope className="text-cyan-400 text-2xl" />
              </div>

              <div>
                <h3 className="text-white font-semibold">Email</h3>
                <p className="text-slate-400">support@cloudflow.com</p>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex items-center gap-5">
              <div className="bg-cyan-500/10 p-4 rounded-xl">
                <FaPhoneAlt className="text-cyan-400 text-2xl" />
              </div>

              <div>
                <h3 className="text-white font-semibold">Phone</h3>
                <p className="text-slate-400">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex items-center gap-5">
              <div className="bg-cyan-500/10 p-4 rounded-xl">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
              </div>

              <div>
                <h3 className="text-white font-semibold">Office</h3>
                <p className="text-slate-400">San Francisco, California</p>
              </div>
            </div>

            {/* Social */}

            <div className="flex gap-5 pt-4">
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <FaTwitter />
              </a>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-950 border border-slate-800 rounded-3xl p-8"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 outline-none focus:border-cyan-500"
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-2">{errors.name}</p>
              )}
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 outline-none focus:border-cyan-500"
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-2">{errors.email}</p>
              )}{" "}
            </div>

            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 mt-5 outline-none focus:border-cyan-500"
            />

            {errors.subject && (
              <p className="text-red-400 text-sm mt-2">{errors.subject}</p>
            )}
            <textarea
              rows="6"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 mt-5 outline-none focus:border-cyan-500 resize-none"
            />

            {errors.message && (
              <p className="text-red-400 text-sm mt-2">{errors.message}</p>
            )}
            <button
              type="submit"
              className="mt-6 bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl w-full font-semibold transition"
            >
              Send Message
            </button>
            {submitted && (
              <div className="mt-6 bg-green-500/10 border border-green-500 rounded-xl p-4">
                <p className="text-green-400 font-medium">
                  ✅ Thank you! Your message has been sent successfully.
                </p>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
