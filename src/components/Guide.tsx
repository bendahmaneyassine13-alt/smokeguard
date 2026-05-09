import { motion } from "framer-motion";
import { Terminal, Smartphone, Settings } from "lucide-react";

const installationSteps = [
  {
    title: "Placer le système dans une zone stratégique",
    desc: "Installez le dispositif dans un endroit clé de votre domicile (cuisine, salon…) pour une détection optimale.",
  },
  {
    title: "Connecter les capteurs (fumée, température)",
    desc: "Branchez le capteur de fumée MQ-2 et le capteur de température DHT22 aux broches correspondantes de l'Arduino.",
  },
  {
    title: "Alimenter le dispositif Arduino",
    desc: "Connectez l'Arduino à une source d'alimentation stable (adaptateur secteur ou batterie).",
  },
];

const appSteps = [
  {
    title: "Se connecter à l'application",
    desc: "Téléchargez l'application mobile et créez votre compte pour accéder au tableau de bord.",
  },
  {
    title: "Surveiller l'état du système",
    desc: "Consultez en temps réel les données de vos capteurs depuis n'importe où.",
  },
  {
    title: "Recevoir les alertes en cas d'incendie",
    desc: "Des notifications push vous alertent immédiatement dès qu'un danger est détecté.",
  },
  {
    title: "Activer / désactiver le système",
    desc: "Contrôlez votre système à distance en un seul clic depuis votre smartphone.",
  },
];

const workflowSteps = [
  { text: "Le capteur capte la fumée ou la chaleur" },
  { text: "L'alarme sonore se déclenche" },
  { text: "Une notification est envoyée au téléphone" },
  { text: "L'utilisateur peut intervenir rapidement" },
];

export function Guide() {
  return (
    <section id="guide" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Tutoriel</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">📖 Guide d'Utilisation</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">

          {/* Installation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-3xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Settings className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-2xl font-bold">🔧 Installation</h4>
            </div>
            <div className="space-y-6">
              {installationSteps.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1 shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 text-primary font-bold text-sm">
                      {idx + 1}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold text-white mb-1">{step.title}</h5>
                    <p className="text-muted-foreground text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Application mobile */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-3xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-2xl font-bold">📱 Application mobile</h4>
            </div>
            <div className="space-y-6">
              {appSteps.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1 shrink-0">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-400/50 text-blue-400 font-bold text-sm">
                      {idx + 1}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold text-white mb-1">{step.title}</h5>
                    <p className="text-muted-foreground text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Fonctionnement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 md:p-12 rounded-3xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center">
              <Terminal className="w-6 h-6 text-orange-400" />
            </div>
            <h4 className="text-2xl font-bold">⚙️ Fonctionnement</h4>
          </div>
          <p className="text-muted-foreground mb-8 text-lg">Lorsqu'un incendie est détecté :</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {workflowSteps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-extrabold text-lg">
                  {idx + 1}
                </div>
                {idx < workflowSteps.length - 1 && (
                  <div className="hidden md:block absolute translate-x-24 text-primary/40 text-xl font-bold">➡️</div>
                )}
                <p className="text-sm font-medium text-white/90 leading-snug">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col md:flex-row gap-3 justify-center items-center text-sm text-muted-foreground">
            {workflowSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-primary">➡️</span>
                <span>{step.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
