import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Loader2, Mail, Phone } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { sendContact } from "@/api";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  subject: z.string().min(2, "Le sujet est requis"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const { toast } = useToast();
  
  const sendMutation = useMutation({
    mutationFn: (data: any) => sendContact(data),
    onSuccess: () => {
      reset();
      toast({
        title: "Message envoyé !",
        description: "Nous vous répondrons dans les plus brefs délais.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Erreur d'envoi",
        description: "Une erreur est survenue, veuillez réessayer.",
      });
    }
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = (data: ContactFormValues) => {
    sendMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-24 relative bg-card/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Support</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">📞 Contact</h3>
            <p className="text-muted-foreground text-lg mb-10">
              Pour toute information ou collaboration, n'hésitez pas à nous contacter.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <a
                    href="mailto:contact@fire-alarm.com"
                    className="font-medium text-white hover:text-primary transition-colors"
                  >
                    contact@fire-alarm.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Téléphone</div>
                  <a
                    href="tel:+213XXXXXXXXX"
                    className="font-medium text-white hover:text-primary transition-colors"
                  >
                    +213 XXX XXX XXX
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="font-bold text-white mb-3">🎯 Objectif pédagogique</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Ce projet nous a permis de développer des compétences en électronique embarquée, programmation Arduino, développement d'applications mobiles et intégration IoT.
              </p>
            </div>
          </div>

          <div className="glass-panel p-8 md:p-10 rounded-3xl">
            <h4 className="text-xl font-bold mb-6">Envoyer un message</h4>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <input
                    {...register("name")}
                    placeholder="Nom complet"
                    className="w-full px-4 py-3 rounded-xl bg-background/80 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <input
                    {...register("email")}
                    placeholder="Adresse email"
                    className="w-full px-4 py-3 rounded-xl bg-background/80 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                  {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <input
                  {...register("subject")}
                  placeholder="Sujet"
                  className="w-full px-4 py-3 rounded-xl bg-background/80 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
                {errors.subject && <p className="text-destructive text-sm mt-1">{errors.subject.message}</p>}
              </div>

              <div>
                <textarea
                  {...register("message")}
                  placeholder="Votre message..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-background/80 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                />
                {errors.message && <p className="text-destructive text-sm mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={sendMutation.isPending}
                className="btn-primary-app w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sendMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                Envoyer le message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
