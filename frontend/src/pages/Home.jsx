import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Play,
  ChevronRight,
  ChevronDown,
  Video,
  Bot,
  TrendingUp,
  Sparkles,
  Activity,
  ClipboardList,
  Upload,
  BrainCircuit,
  LineChart,
} from "lucide-react";
import { useState } from "react";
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

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-16 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-400">{subtitle}</p>
    </div>
  );
}

function HeroPanel() {
  const stats = [
    { label: "Technique Score", value: "87%", icon: BrainCircuit },
    { label: "AI Confidence", value: "91%", icon: Sparkles },
    { label: "Videos Analysed", value: "28", icon: Video },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative rounded-3xl border border-white/10 bg-[#0B1220] p-8 shadow-2xl shadow-cyan-500/10"
    >
      <div className="absolute -top-6 -right-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-cyan-500/30">
        <BrainCircuit size={28} className="text-white" />
      </div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Latest Analysis</p>
      <h3 className="mb-6 text-xl font-bold text-white">Bowling Technique Report</h3>
      <div className="space-y-4">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <div className="flex items-center gap-3">
              <s.icon size={18} className="text-cyan-400" />
              <span className="text-sm text-slate-300">{s.label}</span>
            </div>
            <span className="font-semibold text-white">{s.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/5">
        <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#070B14] py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.08),transparent_50%)]" />
      <Container>
        <div className="relative grid items-center gap-16 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Eyebrow>AI Powered Cricket Coaching</Eyebrow>
            <h1 className="mt-8 text-5xl font-bold leading-tight text-white md:text-6xl xl:text-7xl">
              Your Personal
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Cricket Coach
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
              Improve batting, bowling and fielding using AI-powered video analysis, instant feedback, personalised
              drills and progress tracking.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90"
              >
                Start Training
                <ChevronRight size={18} />
              </Link>
              
                <a
                href="#demo"
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-4 text-white hover:bg-white/10"
              >
                <Play size={18} />
                Watch Demo
              </a>
            </div>
          </motion.div>
          <HeroPanel />
        </div>
      </Container>
    </section>
  );
}

const FEATURES = [
  { icon: Video, title: "AI Video Analysis", body: "Upload your batting, bowling or fielding videos and receive frame-by-frame technique analysis." },
  { icon: Bot, title: "Personal Cricket Coach", body: "Chat with an AI coach that answers cricket questions, suggests drills and explains techniques." },
  { icon: LineChart, title: "Progress Dashboard", body: "Track scores, practice history and improvements over time with detailed performance reports." },
  { icon: ClipboardList, title: "Personalized Practice", body: "Receive customized training plans based on your strengths, weaknesses and playing role." },
  { icon: Activity, title: "Pose Detection", body: "Computer Vision detects body posture and compares your movements with proper technique." },
  { icon: TrendingUp, title: "Performance Reports", body: "Get easy-to-understand reports highlighting mistakes, strengths and areas for improvement." },
];

function Features() {
  return (
    <section id="features" className="bg-[#070B14] py-24">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to improve your game"
          subtitle="CricketAI combines Artificial Intelligence, Computer Vision and Generative AI into one complete cricket coaching platform."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/10 bg-[#0B1220] p-8 transition hover:-translate-y-1 hover:border-cyan-500/30"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-cyan-500/20">
                <feature.icon size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{feature.body}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const STEPS = [
  { n: "01", icon: Upload, title: "Upload Your Video", body: "Record your batting, bowling or fielding technique using your phone." },
  { n: "02", icon: BrainCircuit, title: "AI Analyses It", body: "Computer Vision analyses every movement frame-by-frame." },
  { n: "03", icon: Sparkles, title: "Receive Coaching", body: "Get corrections, drills and an overall performance score." },
  { n: "04", icon: TrendingUp, title: "Track Progress", body: "Monitor improvements after every practice session from your dashboard." },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#080B14] py-24">
      <Container>
        <SectionHeading eyebrow="How It Works" title="Four simple steps" subtitle="Start improving your cricket in just a few minutes." />
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/10 bg-[#0B1220] p-8"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent">
                  {step.n}
                </span>
                <step.icon size={22} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function DemoVideo() {
  return (
    <section id="demo" className="bg-[#070B14] py-24">
      <Container>
        <SectionHeading eyebrow="Demo" title="See CricketAI in action" subtitle="A walkthrough of how the AI breaks down your technique and gives coaching feedback." />
        <div className="flex aspect-video items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#0B1220]">
          <div className="flex flex-col items-center gap-3 text-slate-500">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-cyan-500/20">
              <Play size={26} className="text-white" />
            </div>
            <span className="text-sm">Demo video coming soon</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

const TESTIMONIALS = [
  { name: "Rahul", role: "College Cricketer", review: "The AI identified mistakes in my batting stance that even I never noticed." },
  { name: "Karthik", role: "Fast Bowler", review: "The bowling analysis helped improve my run-up consistency and accuracy." },
  { name: "Aakash", role: "School Player", review: "It feels like having a personal cricket coach available 24/7." },
];

function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#080B14] py-24">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="Loved by cricket players" subtitle="Players are already improving their game using CricketAI." />
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/10 bg-[#0B1220] p-8"
            >
              <p className="leading-7 text-slate-300">"{item.review}"</p>
              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 font-bold text-white">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-white">{item.name}</h4>
                  <p className="text-sm text-cyan-400">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const FAQS = [
  { q: "Do I need professional equipment?", a: "No. A normal smartphone camera is enough for video analysis." },
  { q: "Can beginners use CricketAI?", a: "Yes. CricketAI is designed for beginners, intermediate and advanced players." },
  { q: "Does it support bowling analysis?", a: "Yes. Batting, bowling and fielding videos are supported." },
];

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-[#070B14] py-24">
      <Container>
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" subtitle="Everything you need to know before getting started." />
        <div className="mx-auto max-w-3xl space-y-4">
          {FAQS.map((item, i) => (
            <div key={item.q} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1220]">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <h3 className="text-lg font-semibold text-white">{item.q}</h3>
                <ChevronDown size={20} className={"text-cyan-400 transition-transform " + (open === i ? "rotate-180" : "")} />
              </button>
              {open === i && <p className="px-6 pb-6 leading-7 text-slate-400">{item.a}</p>}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-[#070B14]">
      <Nav />
      <Hero />
      <Features />
      <HowItWorks />
      <DemoVideo />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}

export default Home;
