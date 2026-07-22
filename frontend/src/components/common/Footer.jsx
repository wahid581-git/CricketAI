import { Link } from "react-router-dom";
import Container from "./Container";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-lg shadow-lg shadow-cyan-500/20">
        🏏
      </div>
      <span className="text-2xl font-bold text-white">CricketAI</span>
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080B14] py-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 leading-7 text-slate-400">
              AI-powered cricket coaching for players who want to improve their skills anytime and anywhere.
            </p>
          </div>
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">Product</h3>
            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="/#features" className="hover:text-white">Features</a>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-white">How It Works</a>
              </li>
              <li>
                <a href="/#demo" className="hover:text-white">Demo</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">Company</h3>
            <ul className="space-y-3 text-slate-400">
              <li>
                <Link to="/about" className="hover:text-white">About</Link>
              </li>
              <li>
                <a href="/#testimonials" className="hover:text-white">Testimonials</a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-white">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">Contact</h3>
            <p className="text-slate-400">support@cricketai.com</p>
            <p className="mt-2 text-slate-400">Chennai, India</p>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-slate-500">
          © {new Date().getFullYear()} CricketAI. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
