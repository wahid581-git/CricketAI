import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Video, BrainCircuit, Bot, Database, Code2, Sparkles } from "lucide-react";
import Container from "../components/common/Container";
import Nav from "../components/common/Nav";
import Footer from "../components/common/Footer";

function Eyebrow({ children }) {
  return (
    <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-300">
      {children}
    </span>
  );
}

const STACK = [
  { icon: Video, title: "Computer Vision", body: "Pose estimation reads batting and bowling technique frame-by-frame from your uploaded video — real joint angles and movement, not guesses." },
  { icon: Bot, title: "Generative AI", body: "Gemini turns the raw technique metrics into a coaching report you can actually use — strengths, weaknesses, and specific drills." },
  { icon: Database, title: "Real Data Pipeline", body: "FastAPI and MongoDB store every analysis, so your progress over time is real history, not a static demo." },
  { icon: Code2, title: "Built in the Open", body: "This is an actively developed project — features ship as they're built, not promised in advance." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#070B14]">
      <Nav />

      {/* Header */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.08),transparent_50%)]" />
        <Container className="relative text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Eyebrow>About CricketAI</Eyebrow>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
              Built for players who don't have a coach in their pocket
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
              Not everyone training seriously has access to a full-time coach. CricketAI exists to close that
              gap — turning a phone video into the kind of frame-by-frame technique feedback a coach would give
              you in the nets.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Mission */}
      <section className="bg-[#080B14] py-20">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Eyebrow>The Idea</Eyebrow>
              <h2 className="mt-6 text-3xl font-bold text-white">
                Coaching-grade feedback, without the coaching-grade access
              </h2>
              <p className="mt-5 leading-8 text-slate-400">
                Good technique feedback is usually locked behind club access, travel, or cost. CricketAI's goal
                is to make the first layer of that feedback — "what's actually happening in your action" —
                available to anyone with a smartphone.
              </p>
              <p className="mt-4 leading-8 text-slate-400">
                It's not a replacement for a real coach. It's what you'd want between sessions: something that
                catches an obvious flaw early, so your next net session with an actual coach starts further ahead.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-[#0B1220] p-8"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-cyan-500/20">
                <Sparkles size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Why AI, specifically</h3>
              <p className="mt-3 leading-7 text-slate-400">
                Pose detection can measure things a player can't see themselves — elbow angle at release,
                head stability through a shot, footwork consistency across an over. Turning those numbers into
                plain-language coaching is where the AI layer comes in.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Tech stack */}
      <section className="bg-[#070B14] py-20">
        <Container>
          <div className="mb-16 text-center">
            <Eyebrow>Under the Hood</Eyebrow>
            <h2 className="mt-6 text-3xl font-bold text-white md:text-4xl">What's actually powering this</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              No smoke and mirrors — here's the real pipeline behind every analysis.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {STACK.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-white/10 bg-[#0B1220] p-6"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500">
                  <item.icon size={20} className="text-white" />
                </div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-[#080B14] py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto flex max-w-3xl flex-col items-center rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600/10 to-cyan-500/10 p-12 text-center"
          >
            <BrainCircuit size={36} className="mb-5 text-cyan-400" />
            <h2 className="text-3xl font-bold text-white">Try it on your own footage</h2>
            <p className="mt-4 max-w-xl text-slate-400">
              Upload a batting or bowling clip and see what the analysis actually looks like.
            </p>
            <Link
              to="/register"
              className="mt-8 flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90"
            >
              Get Started
              <ChevronRight size={18} />
            </Link>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
