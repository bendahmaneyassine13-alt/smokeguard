import { useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2, CheckCircle2, ShoppingCart } from "lucide-react";
import { placeOrder } from "@/api";
import { useToast } from "@/hooks/use-toast";

type OrderFormData = {
  name: string;
  phone: string;
  address: string;
  quantity: number;
};

export function OrderForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<OrderFormData>({
    defaultValues: { quantity: 1 }
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const onSubmit = async (data: OrderFormData) => {
    setIsSubmitting(true);
    try {
      const response = await placeOrder(data);
      if (response.success) {
        setIsSuccess(true);
        toast({
          title: "Commande Reçue !",
          description: "Nous vous contacterons très prochainement.",
        });
      }
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: `Échec de la commande: ${error?.message || "Veuillez réessayer."}`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center p-10 space-y-6 bg-[#1A2235] rounded-[2rem] border border-[#00D26A]/30 shadow-2xl">
        <div className="w-24 h-24 rounded-full bg-[#00D26A]/10 border border-[#00D26A]/25 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-12 h-12 text-[#00D26A]" />
        </div>
        <h3 className="text-3xl font-extrabold text-[#E8EDF5]">Commande Réussie !</h3>
        <p className="text-[#8B9AB0] text-lg leading-relaxed max-w-sm mx-auto">
          Merci pour votre confiance. Notre équipe vous contactera dans les plus brefs délais pour confirmer l'expédition.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="btn-outline-app py-4 px-8 text-base font-bold mt-6 inline-block"
        >
          Passer une autre commande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-left p-8 sm:p-10 bg-[#1A2235] rounded-[2rem] border border-[#FF2D55]/20 shadow-[0_12px_40px_rgb(0,0,0,0.4)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-[#FF2D55]/10 rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#00D26A]/10 rounded-full blur-[60px] pointer-events-none" />
      
      <div className="relative z-10">
        <div className="mb-8">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#E8EDF5] mb-2 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#FF2D55]/10 flex items-center justify-center text-[#FF2D55]">1</span>
            Vos coordonnées
          </h3>
          <p className="text-[#8B9AB0] text-sm">Remplissez ces informations pour la livraison.</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#E8EDF5] mb-2">Nom Complet</label>
            <input
              {...register("name", { required: "Ce champ est requis", minLength: 2 })}
              className="w-full px-5 py-4 rounded-xl text-[#E8EDF5] text-base focus:outline-none focus:border-[#FF2D55] focus:ring-2 focus:ring-[#FF2D55]/20 transition-all placeholder:text-[#4A5568]"
              style={{ background: "#111827", border: "1px solid #2A3750" }}
              placeholder="Ex: Ahmed Benali"
            />
            {errors.name && <p className="text-[#FF2D55] text-xs mt-1.5 font-medium">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#E8EDF5] mb-2">Numéro de Téléphone</label>
            <input
              {...register("phone", { required: "Ce champ est requis", pattern: { value: /^[+0-9\s-]{8,20}$/, message: "Numéro invalide" } })}
              className="w-full px-5 py-4 rounded-xl text-[#E8EDF5] text-base focus:outline-none focus:border-[#FF2D55] focus:ring-2 focus:ring-[#FF2D55]/20 transition-all placeholder:text-[#4A5568]"
              style={{ background: "#111827", border: "1px solid #2A3750" }}
              placeholder="Ex: 0550 12 34 56"
            />
            {errors.phone && <p className="text-[#FF2D55] text-xs mt-1.5 font-medium">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#E8EDF5] mb-2">Adresse de Livraison</label>
            <textarea
              {...register("address", { required: "Ce champ est requis" })}
              className="w-full px-5 py-4 rounded-xl text-[#E8EDF5] text-base focus:outline-none focus:border-[#FF2D55] focus:ring-2 focus:ring-[#FF2D55]/20 transition-all placeholder:text-[#4A5568]"
              style={{ background: "#111827", border: "1px solid #2A3750" }}
              placeholder="Votre adresse complète (Wilaya, Commune, Rue...)"
              rows={3}
            />
            {errors.address && <p className="text-[#FF2D55] text-xs mt-1.5 font-medium">{errors.address.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#E8EDF5] mb-2">Quantité</label>
            <input
              type="number"
              {...register("quantity", { required: "Ce champ est requis", min: 1 })}
              className="w-full px-5 py-4 rounded-xl text-[#E8EDF5] text-base focus:outline-none focus:border-[#FF2D55] focus:ring-2 focus:ring-[#FF2D55]/20 transition-all"
              style={{ background: "#111827", border: "1px solid #2A3750" }}
            />
            {errors.quantity && <p className="text-[#FF2D55] text-xs mt-1.5 font-medium">{errors.quantity.message}</p>}
          </div>
        </div>

        <div className="pt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 sm:py-5 text-lg font-bold tracking-wide flex items-center justify-center gap-3 hover:-translate-y-1 hover:scale-[1.02] transition-all disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:scale-100"
            style={{ background: "#FF2D55", color: "#fff", borderRadius: "1rem", boxShadow: "0 10px 30px rgba(255,45,85,0.4)" }}
          >
            {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <ShoppingCart className="w-6 h-6" />}
            {isSubmitting ? "Traitement en cours..." : "Confirmer la commande"}
          </button>
          
          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-[#8B9AB0]">
            <CheckCircle2 className="w-4 h-4 text-[#00D26A]" />
            Paiement sécurisé à la livraison
          </div>
        </div>
      </div>
    </form>
  );
}
