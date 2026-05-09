import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Success() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-3">Paiement réussi ! 🎉</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Merci pour votre commande. Vous recevrez une confirmation par email sous peu. Notre équipe vous contactera pour la livraison.
        </p>
        <a
          href="/"
          className="btn-primary-app px-8 py-4"
        >
          Retour à l'accueil
        </a>
      </motion.div>
    </div>
  );
}
