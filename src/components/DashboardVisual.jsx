import { motion } from "framer-motion";

export default function DashboardVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      className="relative w-full max-w-[520px] mx-auto"
    >
      {/* ambient glow, kept subtle */}
      <div className="absolute -inset-10 bg-blue/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative border border-line2 bg-panel/90 backdrop-blur-sm">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-mute2/50" />
            <span className="w-2 h-2 rounded-full bg-mute2/50" />
            <span className="w-2 h-2 rounded-full bg-mute2/50" />
          </div>
          <span className="font-mono text-[10px] text-mute2 tracking-wide">
            project_status.dashboard
          </span>
          <span className="w-2 h-2 rounded-full bg-blue-bright animate-blink" />
        </div>

        {/* code snippet */}
        <div className="px-5 py-4 font-mono text-[11px] leading-relaxed border-b border-line">
          <p className="text-mute2">
            <span className="text-blue-bright">const</span> project ={" "}
            <span className="text-mute">{"{"}</span>
          </p>
          <p className="text-mute pl-4">
            status: <span className="text-violet">"in_progress"</span>,
          </p>
          <p className="text-mute pl-4">
            phase: <span className="text-violet">"build"</span>,
          </p>
          <p className="text-mute pl-4">
            deliverable: <span className="text-violet">"dashboard"</span>,
          </p>
          <p className="text-mute2">{"}"}</p>
        </div>

        {/* metrics row */}
        <div className="grid grid-cols-3 border-b border-line">
          {[
            { label: "Records", value: "12.4k" },
            { label: "Accuracy", value: "94.2%" },
            { label: "Uptime", value: "99.1%" },
          ].map((m, i) => (
            <div
              key={m.label}
              className={`px-4 py-3.5 ${i !== 2 ? "border-r border-line" : ""}`}
            >
              <p className="font-mono text-[9px] tracking-widest2 uppercase text-mute2">
                {m.label}
              </p>
              <p className="font-display text-lg text-ink mt-1">{m.value}</p>
            </div>
          ))}
        </div>

        {/* animated chart */}
        <div className="px-5 py-5">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[9px] tracking-widest2 uppercase text-mute2">
              Weekly Throughput
            </span>
            <span className="font-mono text-[9px] text-blue-bright">
              +18.6%
            </span>
          </div>
          <svg viewBox="0 0 400 110" className="w-full h-24" fill="none">
            <defs>
              <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3E7BFA" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3E7BFA" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 40, 60, 80].map((y) => (
              <line
                key={y}
                x1="0"
                x2="400"
                y1={y}
                y2={y}
                stroke="#1A2131"
                strokeWidth="1"
              />
            ))}
            <motion.path
              d="M0,85 L50,70 L100,75 L150,50 L200,58 L250,32 L300,40 L350,18 L400,25"
              stroke="#6AA1FF"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 0.6, ease: "easeInOut" }}
            />
            <motion.path
              d="M0,85 L50,70 L100,75 L150,50 L200,58 L250,32 L300,40 L350,18 L400,25 L400,110 L0,110 Z"
              fill="url(#chartFill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </svg>
        </div>
      </div>

      {/* floating tag */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="hidden md:flex absolute -right-6 top-10 border border-line2 bg-panel px-3 py-2 items-center gap-2"
      >
        <span className="w-1.5 h-1.5 bg-blue-bright" />
        <span className="font-mono text-[10px] text-mute">Power BI · Live</span>
      </motion.div>
    </motion.div>
  );
}
