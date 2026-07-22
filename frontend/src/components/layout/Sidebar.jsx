import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  History,
  CalendarDays,
  Bot,
  TrendingUp,
  Trophy,
  User,
  Settings,
  Menu,
  X,
  ChevronRight,
  Activity,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { title: "Upload Analysis", icon: Upload, path: "/upload" },
  { title: "History", icon: History, path: "/history" },
  { title: "Practice Plan", icon: CalendarDays, path: "/planner" },
  { title: "AI Coach", icon: Bot, path: "/coach" },
  { title: "Progress", icon: TrendingUp, path: "/progress" },
  { title: "Leaderboard", icon: Trophy, path: "/leaderboard" },
  { title: "Profile", icon: User, path: "/profile" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu */}
      <button
        onClick={() => setOpen(true)}
        className="fixed left-5 top-5 z-50 rounded-xl border border-white/10 bg-[#101827] p-3 text-white lg:hidden"
      >
        <Menu size={20} />
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <motion.aside
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className={`
          fixed lg:relative z-50
          h-screen w-[280px]
          bg-[#0B1220]
          border-r border-white/10
          flex flex-col
          transition-all duration-300
          ${open ? "left-0" : "-left-[300px]"}
          lg:left-0
        `}
      >
        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute right-5 top-5 text-slate-400 lg:hidden"
        >
          <X size={20} />
        </button>

        {/* Brand */}
        <div className="border-b border-white/10 px-6 py-6">
          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-lg shadow-lg shadow-cyan-500/20">
              🏏
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                CricketAI
              </h1>

              <p className="text-xs text-slate-500">
                Intelligent Cricket Coach
              </p>
            </div>

          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">

          <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">
            Navigation
          </p>

          <nav className="space-y-1.5">

            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink key={item.title} to={item.path}>
                  {({ isActive }) => (
                    <motion.div
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.98 }}
                      className={`group flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-200 ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600/90 to-cyan-500/90 text-white shadow-md shadow-blue-500/20"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">

                        <Icon size={18} />

                        <span className="text-[15px] font-medium">
                          {item.title}
                        </span>

                      </div>

                      <ChevronRight
                        size={14}
                        className={`transition-all ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }`}
                      />
                    </motion.div>
                  )}
                </NavLink>
              );
            })}

          </nav>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 p-4">

          <div className="rounded-2xl border border-green-500/15 bg-gradient-to-br from-green-500/5 to-cyan-500/5 p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/10">
                <Activity size={18} className="text-green-400" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Backend Online
                </h3>

                <p className="text-xs text-green-400">
                  FastAPI Connected
                </p>
              </div>

            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-green-400 to-cyan-400" />
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              AI services are active and ready to analyze your cricket videos.
            </p>

          </div>

        </div>

      </motion.aside>
    </>
  );
}
