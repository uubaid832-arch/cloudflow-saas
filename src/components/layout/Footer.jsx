import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-cyan-400">CloudFlow</h3>

            <p className="mt-4 text-gray-400">
              Smart SaaS platform for growing businesses.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>

            <ul className="space-y-2 text-gray-400">
              <li>Features</li>
              <li>Pricing</li>
              <li>Integrations</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>

            <ul className="space-y-2 text-gray-400">
              <li>About</li>
              <li>Careers</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>

            <div className="flex gap-4 text-2xl">
              <FaFacebook />

              <FaTwitter />

              <FaLinkedin />
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 CloudFlow. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
