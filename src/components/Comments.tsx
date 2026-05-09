import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Star, MessageSquareQuote, Loader2, User } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getComments, createComment, type Comment } from "@/api";
import { useToast } from "@/hooks/use-toast";

const commentSchema = z.object({
  name: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  message: z.string().min(5, "Le message doit contenir au moins 5 caractères"),
  rating: z.coerce.number().min(1, "Veuillez donner une note").max(5),
});

type CommentFormValues = z.infer<typeof commentSchema>;

export function Comments() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [hoveredStar, setHoveredStar] = useState(0);

  const { data: comments, isLoading } = useQuery({
    queryKey: ["comments"],
    queryFn: getComments
  });
  
  const createMutation = useMutation({
    mutationFn: (data: Partial<Comment>) => createComment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
      reset();
      toast({
        title: "Merci pour votre avis !",
        description: "Votre commentaire a été publié avec succès.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible d'envoyer le commentaire.",
      });
    }
  });

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<CommentFormValues>({
    resolver: zodResolver(commentSchema),
    defaultValues: { rating: 5, email: "" }
  });

  const currentRating = watch("rating");

  const onSubmit = (data: CommentFormValues) => {
    createMutation.mutate(data);
  };

  return (
    <section id="comments" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Retours</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-4 text-gradient">💬 Avis & Retours</h3>
          <p className="text-muted-foreground text-lg">
            Votre avis nous aide à améliorer notre système. Partagez vos impressions, idées ou suggestions.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Comments List */}
          <div className="lg:col-span-7 space-y-6">
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : comments && comments.length > 0 ? (
              comments.map((comment: Comment) => (
                <div key={comment.id} className="glass-panel p-6 rounded-2xl">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-white">{comment.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {format(new Date(comment.createdAt), "d MMMM yyyy", { locale: fr })}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${star <= comment.rating ? "fill-yellow-500 text-yellow-500" : "text-muted"}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{comment.message}</p>
                </div>
              ))
            ) : (
              <div className="glass-panel p-12 rounded-2xl text-center flex flex-col items-center justify-center">
                <MessageSquareQuote className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
                <p className="text-lg text-muted-foreground">Aucun avis pour le moment. Soyez le premier !</p>
              </div>
            )}
          </div>

          {/* Comment Form */}
          <div className="lg:col-span-5">
            <div className="glass-panel p-8 rounded-3xl sticky top-32">
              <h4 className="text-2xl font-bold mb-2">Laisser un avis</h4>
              <p className="text-muted-foreground text-sm mb-6">Partagez votre expérience avec notre système.</p>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Note</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setValue("rating", star)}
                        onMouseEnter={() => setHoveredStar(star)}
                        onMouseLeave={() => setHoveredStar(0)}
                        className="p-1 focus:outline-none focus:scale-110 transition-transform"
                      >
                        <Star 
                          className={`w-8 h-8 transition-colors ${
                            star <= (hoveredStar || currentRating) 
                              ? "fill-yellow-500 text-yellow-500" 
                              : "text-muted hover:text-muted-foreground"
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                  {errors.rating && <p className="text-destructive text-sm mt-1">{errors.rating.message}</p>}
                </div>

                <div>
                  <input
                    {...register("name")}
                    placeholder="Votre nom"
                    className="w-full px-4 py-3 rounded-xl bg-background/50 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <input
                    {...register("email")}
                    placeholder="Email (optionnel)"
                    className="w-full px-4 py-3 rounded-xl bg-background/50 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                  {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <textarea
                    {...register("message")}
                    placeholder="Vos impressions, idées ou suggestions..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-background/50 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  />
                  {errors.message && <p className="text-destructive text-sm mt-1">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="w-full px-6 py-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {createMutation.isPending && <Loader2 className="w-5 h-5 animate-spin" />}
                  Publier l'avis
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
