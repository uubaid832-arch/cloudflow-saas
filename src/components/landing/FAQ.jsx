import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "What is CloudFlow?",
    answer:
      "CloudFlow is a modern SaaS platform that helps businesses manage projects, automate workflows, collaborate with teams, and monitor business performance from one dashboard.",
  },
  {
    question: "Can I try CloudFlow for free?",
    answer:
      "Yes! We offer a 14-day free trial with access to all premium features. No credit card is required.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. Your data is protected using enterprise-grade encryption, secure cloud storage, role-based access control, and regular backups.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your subscription at any time without any hidden charges.",
  },
  {
    question: "Do you provide customer support?",
    answer:
      "Yes. Our dedicated support team is available 24/7 via email, live chat, and our help center.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-slate-950 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="uppercase tracking-widest text-cyan-400">FAQ</span>

          <h2 className="text-4xl font-bold text-white mt-4">
            Frequently Asked Questions
          </h2>

          <p className="text-slate-400 mt-4">
            Everything you need to know about CloudFlow.
          </p>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <h3 className="text-lg font-semibold text-white">
                  {faq.question}
                </h3>

                <motion.div
                  animate={{
                    rotate: openIndex === index ? 180 : 0,
                  }}
                >
                  <FaChevronDown className="text-cyan-400" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-slate-400 leading-7">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
