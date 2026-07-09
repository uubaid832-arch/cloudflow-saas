import { motion } from "framer-motion";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";

import blog1 from "../../assets/blog1.jfif";
import blog2 from "../../assets/blog2.jfif";
import blog3 from "../../assets/blog3.jfif";

const blogs = [
  {
    id: 1,
    title: "How AI is Transforming Modern Businesses",
    date: "July 8, 2026",
    image: blog1,
    description:
      "Discover how artificial intelligence is helping organizations automate workflows, improve productivity, and make smarter decisions.",
  },
  {
    id: 2,
    title: "Top 10 Productivity Hacks for Remote Teams",
    date: "July 2, 2026",
    image: blog2,
    description:
      "Explore practical strategies that help remote teams stay connected, organized, and highly productive.",
  },
  {
    id: 3,
    title: "Why Cloud Platforms Are the Future",
    date: "June 28, 2026",
    image: blog3,
    description:
      "Cloud technology enables scalability, security, and flexibility for businesses of every size.",
  },
];

function Blog() {
  return (
    <section id="blog" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="text-center mb-16">
          <span className="text-cyan-400 uppercase tracking-widest">
            Latest Articles
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Insights & Resources
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Stay updated with industry trends, productivity tips, and the latest
            innovations in SaaS technology.
          </p>
        </div>

        {/* Blog Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-cyan-500 transition duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-60 object-cover hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-7">
                <div className="flex items-center gap-2 text-cyan-400 text-sm">
                  <FaCalendarAlt />

                  <span>{blog.date}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mt-4">
                  {blog.title}
                </h3>

                <p className="text-slate-400 mt-4 leading-7">
                  {blog.description}
                </p>

                <button className="mt-6 flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition">
                  Read More
                  <FaArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;
