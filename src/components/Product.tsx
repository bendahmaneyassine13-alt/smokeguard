import { motion } from "framer-motion";
import { CloudRainWind, ThermometerSun, Smartphone, BellRing, Cpu, Wifi } from "lucide-react";

const features = [
  {
    title: "Détection de fumée 🔥",
    description: "Capteur MQ-2 qui détecte rapidement la fumée et les gaz inflammables avant que le feu ne se propage.",
    icon: CloudRainWind,
  },
  {
    title: "Détection de température élevée 🌡️",
    description: "Surveillance précise de la température ambiante pour identifier tout risque d'incendie en temps réel.",
    icon: ThermometerSun,
  },
  {
    title: "Notification instantanée 📱",
    description: "Alertes push envoyées immédiatement sur votre smartphone dès qu'un danger est détecté.",
    icon: Smartphone,
  },
  {
    title: "Alerte sonore (buzzer) 🚨",
    description: "Buzzer puissant qui se déclenche automatiquement pour avertir les occupants du logement.",
    icon: BellRing,
  },
  {
    title: "Contrôle via application",
    description: "Gérez et surveillez votre système à distance depuis n'importe où grâce à l'application mobile dédiée.",
    icon: Wifi,
  },
  {
    title: "Installation simple",
    description: "Mise en place rapide et facile, sans nécessiter de compétences techniques avancées.",
    icon: Cpu,
  },
];

export function Product() {
  return (
    <section id="product" className="py-24 relative bg-card/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Notre Solution</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-4 text-gradient">Smart Fire Alarm Arduino</h3>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Un dispositif intelligent équipé de capteurs de fumée et de température permettant de détecter un début d'incendie. Il est connecté à une application mobile pour une surveillance à distance en temps réel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass-panel p-8 rounded-3xl hover:bg-white/[0.02] hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-1 rounded-3xl bg-gradient-to-b from-white/10 to-transparent">
          <div className="glass-panel p-8 md:p-12 rounded-[22px] flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h4 className="text-2xl font-bold mb-2">Intéressé par notre solution ?</h4>
              <p className="text-muted-foreground">Contactez-nous pour plus d'informations sur le projet.</p>
            </div>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="btn-primary-app px-8 py-4"
              >
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
