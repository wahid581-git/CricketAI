
import {
  Bell,
  Search,
  Activity,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getSavedUser } from "../../services/authService";

export default function Topbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = getSavedUser();
    setUser(savedUser);
  }, []);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070B14]/80 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between px-8">
        {/* Left */}
        <div className="flex items-center gap-6">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Dashboard
            </h1>

            <p className="text-sm text-slate-400">
              Welcome back to CricketAI
            </p>
          </div>
        </div>

        {/* Center */}
        <div className="hidden xl:flex">
          <div className="flex w-[420px] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3">
            <Search
              className="text-slate-500"
              size={20}
            />

            <input
              type="text"
              placeholder="Search analysis, players, reports..."
              className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hidden items-center gap-2 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-2 lg:flex"
          >
            <Activity
              size={18}
              className="text-green-400"
            />

            <span className="text-sm text-green-300">
              Backend Online
            </span>
          </motion.div>

          <div className="hidden items-center gap-2 text-slate-400 xl:flex">
            <CalendarDays size={18} />

            <span className="text-sm">
              {today}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="relative rounded-xl border border-white/10 bg-white/5 p-3"
          >
            <Bell className="text-white" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </motion.button>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-lg font-bold text-white">
              {initials}
            </div>

            <div className="hidden lg:block">
              <h3 className="font-semibold text-white">
                {user?.name || "Player"}
              </h3>

              <p className="text-xs text-slate-400">
                {user?.role || "Cricket Player"}
              </p>
            </div>

            <ChevronDown
              className="text-slate-400"
              size={18}
            />
          </motion.div>
        </div>
      </div>
    </header>
  );
}
