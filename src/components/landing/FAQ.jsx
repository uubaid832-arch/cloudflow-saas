import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "How does the free trial work?",
      answer: "You can use all premium features free for 14 days.",
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes, you can cancel your subscription anytime.",
    },
    {
      question: "Is my data secure?",
      answer: "We use enterprise-grade encryption and security practices.",
    },
    {
      question: "Do you offer customer support?",
      answer: "Yes, our support team is available 24/7.",
    },
  ];

  const [active, setActive] = useState(null);

  return (
    <section id="faq" className="py-24 px-6 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="mb-4 border border-slate-800 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setActive(active === index ? null : index)}
              className="w-full text-left p-5 bg-slate-900"
            >
              {faq.question}
            </button>

            {active === index && (
              <div className="p-5 bg-slate-800">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
