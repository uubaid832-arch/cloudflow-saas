import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Logo */}

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-cyan-400">CloudFlow</h2>

            <p className="text-slate-400 mt-6 leading-8">
              CloudFlow is a modern SaaS platform that helps businesses
              streamline workflows, collaborate efficiently, and make smarter
              decisions using AI-powered analytics.
            </p>

            <div className="flex gap-4 mt-8">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-11 h-11 rounded-full bg-slate-900 border border-slate-800 hover:bg-cyan-500 hover:border-cyan-500 transition flex items-center justify-center"
                  >
                    <Icon />
                  </a>
                ),
              )}
            </div>
          </div>

          {/* Company */}

          <div>
            <h3 className="text-white text-xl font-semibold mb-6">Company</h3>

            <ul className="space-y-4 text-slate-400">
              <li>
                <a href="#about" className="hover:text-cyan-400">
                  About
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-cyan-400">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-cyan-400">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-cyan-400">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}

          <div>
            <h3 className="text-white text-xl font-semibold mb-6">Resources</h3>

            <ul className="space-y-4 text-slate-400">
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Terms
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}

          <div>
            <h3 className="text-white text-xl font-semibold mb-6">
              Newsletter
            </h3>

            <p className="text-slate-400 mb-5">Subscribe for updates.</p>

            <div className="relative">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 pr-12 outline-none focus:border-cyan-500"
              />

              <button className="absolute right-2 top-2 bg-cyan-500 p-2 rounded-lg hover:bg-cyan-600">
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500">
            © 2026 CloudFlow. All Rights Reserved.
          </p>

          <p className="text-slate-500 mt-4 md:mt-0">
            Designed & Developed with ❤️ using React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
