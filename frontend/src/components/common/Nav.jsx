import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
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

export default function Nav() {
  const [open, setOpen] = useState(false);
  const navItems = ["Features", "How It Works", "Testimonials", "FAQ"];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070B14]/90 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            
            <a
              key={item}
              href={"/#" + item.toLowerCase().split(" ").join("-")}
              className="text-slate-400 transition hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <Link to="/login" className="rounded-xl border border-white/10 px-5 py-2 text-white hover:bg-white/5">
            Login
          </Link>
          <Link
            to="/register"
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90"
          >
            Get Started
            <ChevronRight size={16} />
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} className="text-white md:hidden">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </Container>
      {open && (
        <div className="border-t border-white/10 bg-[#070B14] md:hidden">
          <Container className="space-y-5 py-5">
            {navItems.map((item) => (
              <a key={item} href={"/#" + item.toLowerCase().split(" ").join("-")} className="block text-white">
                {item}
              </a>
            ))}
            <Link to="/login" className="block text-white">Login</Link>
            <Link to="/register" className="block font-semibold text-cyan-400">Get Started</Link>
          </Container>
        </div>
      )}
    </header>
  );
}
