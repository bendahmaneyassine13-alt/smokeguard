import { motion } from "framer-motion";
import { ShieldAlert, Smartphone } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
          alt="Dark tech background"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E17]/60 via-[#0A0E17]/85 to-[#0A0E17]" />
        {/* App-style radial glow — fire red */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_60%_40%,rgba(255,45,85,0.10),transparent)]" />
        {/* App-style radial glow — green */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_20%_80%,rgba(0,210,106,0.07),transparent)]" />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{backgroundImage:'linear-gradient(#8B9AB0 1px,transparent 1px),linear-gradient(90deg,#8B9AB0 1px,transparent 1px)',backgroundSize:'48px 48px'}} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-7"
        >
          {/* Status badge — matching app style */}
          <div className="inline-flex items-center gap-2.5 w-fit px-4 py-2 rounded-full bg-[#111827] border border-[#2A3750]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D26A] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00D26A]" />
            </span>
            <span className="text-xs font-semibold text-[#00D26A] tracking-widest uppercase">Système Actif 24/7</span>
          </div>

          {/* Title */}
          <div>
            <h1 className="text-5xl md:text-[64px] font-extrabold leading-[1.05] mb-3">
              <span className="text-[#E8EDF5]">🔥 Système d'Alarme</span>
              <br />
              <span className="text-gradient-fire">Incendie</span>{" "}
              <span className="text-[#E8EDF5]">Intelligent</span>
            </h1>
            <div className="w-16 h-1 bg-[#FF2D55] rounded-full mt-4 mb-5" />
          </div>

          <p className="text-base text-[#8B9AB0] max-w-xl leading-relaxed">
            Une solution connectée pour détecter rapidement les incendies et protéger votre maison en temps réel grâce à un système Arduino intelligent.
          </p>

          <p className="text-sm text-[#8B9AB0]/80 max-w-xl leading-relaxed">
            Notre projet conçoit un système d'alarme intelligent basé sur Arduino, capable de détecter la fumée et la chaleur, et d'alerter immédiatement via une application mobile. Protection rapide, fiable et accessible.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#project" className="btn-fire-app px-7 py-3 text-sm font-semibold tracking-wide">
              👉 Découvrir le projet
            </a>
            <a href="#order" className="btn-primary-app px-7 py-3 text-sm font-semibold tracking-wide">
              🛒 Commander
            </a>
            <a href="#guide" className="btn-outline-app px-6 py-3 text-sm">
              Voir le guide
            </a>
          </div>

          {/* Stats — app card style */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            {[
              { value: "<2s", label: "Temps de réponse" },
              { value: "99%", label: "Précision capteurs" },
              { value: "24/7", label: "Surveillance" },
            ].map((s) => (
              <div key={s.value} className="app-card-inner p-4 rounded-xl text-center">
                <div className="text-2xl font-bold font-display text-[#00D26A] tracking-tight">{s.value}</div>
                <div className="text-[10px] text-[#8B9AB0] mt-1 tracking-wide uppercase">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — image + floating cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[580px] flex items-center justify-center"
        >
          <div className="absolute w-80 h-80 bg-[#FF2D55]/12 rounded-full blur-[120px]" />
          <div className="absolute w-56 h-56 bg-[#00D26A]/08 rounded-full blur-[80px] translate-x-16 translate-y-12" />
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop"
            alt="Dispositif Arduino Alarme Incendie"
            className="relative z-10 w-full max-w-md object-contain drop-shadow-2xl animate-[float_6s_ease-in-out_infinite]"
          />

          {/* App-style floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute top-10 right-0 app-card p-4 rounded-2xl animate-[float_5s_ease-in-out_infinite_0.5s]"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#00D26A]/10 flex items-center justify-center">
                <Smartphone className="w-4 h-4 text-[#00D26A]" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#E8EDF5]">App Mobile</div>
                <div className="text-[10px] text-[#8B9AB0]">Alertes instantanées 📱</div>
              </div>
            </div>
            <div className="tag-success text-[10px] py-0.5">
              <div className="dot-green" />
              ONLINE
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-20 left-0 app-card p-4 rounded-2xl animate-[float_7s_ease-in-out_infinite_1s]"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#FF2D55]/10 flex items-center justify-center">
                <ShieldAlert className="w-4 h-4 text-[#FF2D55]" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#E8EDF5]">Capteur MQ-2</div>
                <div className="text-[10px] text-[#8B9AB0]">Détection Fumée 🔥</div>
              </div>
            </div>
            <div className="text-[10px] text-[#8B9AB0] font-mono">18 PPM — Normal</div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
      `}</style>
    </section>
  );
}
