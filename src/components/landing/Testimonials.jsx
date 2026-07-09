import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

import user1 from "../../assets/user1.jfif";
import user2 from "../../assets/user2.jfif";
import user3 from "../../assets/user3.jfif";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "Google",
    image: user1,
    review:
      "CloudFlow completely transformed the way our team collaborates. The interface is intuitive, fast, and packed with powerful features.",
  },
  {
    id: 2,
    name: "David Miller",
    role: "CEO",
    company: "TechNova",
    image: user2,
    review:
      "The analytics dashboard gives us real-time insights that help us make better business decisions every day.",
  },
  {
    id: 3,
    name: "Emily Wilson",
    role: "Project Lead",
    company: "Microsoft",
    image: user3,
    review:
      "Our productivity increased dramatically after switching to CloudFlow. I highly recommend it for growing teams.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-cyan-400 uppercase tracking-widest">
            Testimonials
          </span>

          <h2 className="text-4xl font-bold text-white mt-4">
            Loved by Thousands of Teams
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Businesses around the world trust CloudFlow to improve productivity
            and simplify collaboration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="bg-slate-950 rounded-3xl border border-slate-800 hover:border-cyan-500 transition p-8"
            >
              <FaQuoteLeft className="text-cyan-400 text-3xl mb-6" />

              <p className="text-slate-300 leading-8">"{item.review}"</p>

              <div className="flex gap-1 mt-6 text-yellow-400">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <div className="flex items-center gap-4 mt-8">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500"
                />

                <div>
                  <h3 className="text-white font-semibold">{item.name}</h3>

                  <p className="text-slate-400 text-sm">{item.role}</p>

                  <span className="text-cyan-400 text-sm">{item.company}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
