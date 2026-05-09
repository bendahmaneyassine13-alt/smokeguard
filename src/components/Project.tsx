import { motion } from "framer-motion";
import { CheckCircle2, Target, BookOpen, Database, Layout, Server } from "lucide-react";

const objectives = [
  "Fiable",
  "Rapide",
  "Économique",
  "Facile à utiliser",
];

export function Project() {
  return (
    <section id="project" className="py-24 relative bg-card/30 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Le Projet</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">💡 À propos du projet</h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="glass-panel p-8 md:p-10 rounded-3xl mb-8">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-7 h-7 text-primary shrink-0" />
                <h4 className="text-xl font-bold">Contexte</h4>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Ce projet a été réalisé dans le cadre d'un mini projet universitaire. Il vise à développer un système intelligent capable de détecter les incendies et d'alerter l'utilisateur à distance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Ce projet s'inscrit dans le domaine de la <span className="text-white font-medium">domotique</span> et de la <span className="text-white font-medium">sécurité intelligente</span>.
              </p>
            </div>

            <div className="glass-panel p-8 md:p-10 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-7 h-7 text-primary shrink-0" />
                <h4 className="text-xl font-bold">Notre objectif</h4>
              </div>
              <p className="text-muted-foreground mb-6">
                Proposer une solution qui soit :
              </p>
              <div className="grid grid-cols-2 gap-4">
                {objectives.map((obj, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="font-semibold text-white">{obj}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="w-full lg:w-1/2">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl -z-10 rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000&auto=format&fit=crop" 
                alt="Application Mobile" 
                className="w-full max-w-md mx-auto drop-shadow-2xl rounded-3xl border border-white/10"
              />
            </div>

            <div className="space-y-4">
              <div className="glass-panel p-6 rounded-2xl flex gap-4 items-start">
                <Server className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="text-lg font-bold mb-1">Hardware — Arduino</h4>
                  <p className="text-muted-foreground text-sm">Arduino Uno gère l'acquisition des signaux analogiques des capteurs et déclenche les alertes locales.</p>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl flex gap-4 items-start">
                <Database className="w-8 h-8 text-blue-400 shrink-0" />
                <div>
                  <h4 className="text-lg font-bold mb-1">Backend — Firebase</h4>
                  <p className="text-muted-foreground text-sm">Base de données temps réel synchronisant l'état des capteurs vers l'application mobile instantanément.</p>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl flex gap-4 items-start">
                <Layout className="w-8 h-8 text-purple-400 shrink-0" />
                <div>
                  <h4 className="text-lg font-bold mb-1">Frontend — Application Mobile</h4>
                  <p className="text-muted-foreground text-sm">Application offrant des notifications push, la surveillance en temps réel et le contrôle à distance du système.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
