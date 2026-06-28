import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("All fields are required.");
      return;
    }

    setError("");
    alert("Message Submitted Successfully!");
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-4 rounded-lg bg-slate-900 border border-slate-700"
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-lg bg-slate-900 border border-slate-700"
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <textarea
            rows="5"
            placeholder="Message"
            className="w-full p-4 rounded-lg bg-slate-900 border border-slate-700"
            onChange={(e) =>
              setForm({
                ...form,
                message: e.target.value,
              })
            }
          />

          {error && <p className="text-red-500">{error}</p>}

          <button className="w-full bg-cyan-500 py-4 rounded-lg hover:bg-cyan-600 transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
