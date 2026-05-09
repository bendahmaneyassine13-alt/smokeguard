import { XCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Cancel() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-12 h-12 text-red-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-3">Paiement annulé</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Votre paiement a été annulé. Aucun montant n'a été débité. Vous pouvez réessayer ou nous contacter via WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/#order"
            className="btn-fire-app px-8 py-4"
          >
            Réessayer
          </a>
          <a
            href="https://wa.me/213659711286"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold border border-white/20 text-white hover:bg-white/5 transition-all"
          >
            Contacter via WhatsApp
          </a>
        </div>
      </motion.div>
    </div>
  );
}
