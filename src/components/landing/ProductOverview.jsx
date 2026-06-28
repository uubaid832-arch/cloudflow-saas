import { motion } from "framer-motion";
import productImage from "../../img/overview.png";

function ProductOverview() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
        >
          <h2 className="text-4xl font-bold mb-6">Simplify Your Workflow</h2>

          <p className="text-gray-400 leading-8">
            CloudFlow helps teams manage projects, monitor performance, automate
            tasks, and collaborate seamlessly from one platform.
          </p>

          <ul className="mt-8 space-y-3">
            <li>✓ Smart Reporting</li>
            <li>✓ Automated Workflows</li>
            <li>✓ Team Collaboration</li>
            <li>✓ Cloud-Based Access</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
        >
          <div>
            <img
              src={productImage}
              alt="Dashboard"
              className="
    rounded-2xl
    shadow-2xl
    w-full
    transition
    duration-300
    hover:scale-105
  "
            />{" "}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProductOverview;
