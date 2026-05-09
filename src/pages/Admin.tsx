import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrders, Order, updateOrderStatus } from "@/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Loader2, Search, Calendar, Package, MapPin, Phone, User } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useState } from "react";

export default function Admin() {
  const queryClient = useQueryClient();
  const { data: orders, isLoading, isError } = useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: getOrders,
    refetchInterval: 5000 // auto refresh every 5 seconds
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => updateOrderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    }
  });

  const handleStatusChange = (id: string, status: string) => {
    updateStatusMutation.mutate({ id, status });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-[#00D26A] border-[#00D26A]/30 bg-[#00D26A]/10';
      case 'processing': return 'text-blue-500 border-blue-500/30 bg-blue-500/10';
      case 'cancelled': return 'text-[#FF2D55] border-[#FF2D55]/30 bg-[#FF2D55]/10';
      default: return 'text-amber-500 border-amber-500/30 bg-amber-500/10';
    }
  };

  const [search, setSearch] = useState("");

  const filteredOrders = orders?.filter(order => 
    order.name.toLowerCase().includes(search.toLowerCase()) || 
    order.phone.includes(search) || 
    order.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0A0E17] text-[#E8EDF5]">
      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold font-display tracking-wide mb-2 flex items-center gap-3">
              Tableau de bord
              <span className="text-sm font-normal px-3 py-1 bg-[#1A2235] border border-[#2A3750] rounded-full text-[#00D26A]">
                {orders?.length || 0} Commandes
              </span>
            </h1>
            <p className="text-[#8B9AB0]">Gérez vos commandes en temps réel.</p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B9AB0]" />
            <input 
              type="text" 
              placeholder="Rechercher (Nom, Tél, ID)..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#1A2235] border border-[#2A3750] text-sm focus:outline-none focus:border-[#00D26A] transition-colors"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#00D26A]" />
          </div>
        ) : isError ? (
          <div className="text-center py-20 text-[#FF2D55] bg-[#FF2D55]/5 rounded-2xl border border-[#FF2D55]/20">
            Une erreur est survenue lors du chargement des commandes. Vérifiez que le serveur backend est lancé.
          </div>
        ) : filteredOrders?.length === 0 ? (
          <div className="text-center py-20 bg-[#1A2235] rounded-2xl border border-[#2A3750]">
            <Package className="w-12 h-12 text-[#8B9AB0] mx-auto mb-4 opacity-50" />
            <p className="text-[#8B9AB0]">Aucune commande trouvée.</p>
          </div>
        ) : (
          <div className="bg-[#111827] rounded-2xl border border-[#2A3750] overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-[#1A2235] text-[#8B9AB0] text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4 font-semibold">ID / Date</th>
                    <th className="px-6 py-4 font-semibold">Client</th>
                    <th className="px-6 py-4 font-semibold">Contact</th>
                    <th className="px-6 py-4 font-semibold">Adresse</th>
                    <th className="px-6 py-4 font-semibold text-center">Qté</th>
                    <th className="px-6 py-4 font-semibold text-right">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A3750]">
                  {filteredOrders?.map((order) => (
                    <tr key={order.id} className="hover:bg-[#1A2235]/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-mono text-xs text-[#E8EDF5] mb-1">{order.id}</div>
                        <div className="flex items-center gap-1.5 text-xs text-[#8B9AB0]">
                          <Calendar className="w-3 h-3" />
                          {format(new Date(order.date), "dd MMM yyyy à HH:mm", { locale: fr })}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-[#E8EDF5] font-medium">
                          <User className="w-4 h-4 text-[#00D26A]" />
                          {order.name}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-[#8B9AB0]">
                          <Phone className="w-3.5 h-3.5" />
                          {order.phone}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-start gap-2 text-[#8B9AB0] max-w-[200px] truncate" title={order.address}>
                          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span className="truncate">{order.address}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center justify-center min-w-[28px] h-7 rounded-lg bg-[#FF2D55]/10 text-[#FF2D55] font-bold">
                          {order.quantity}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <select
                          value={order.status || "pending"}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          disabled={updateStatusMutation.isPending}
                          className={`text-xs font-semibold rounded-full px-3 py-1.5 appearance-none cursor-pointer outline-none transition-colors border ${getStatusColor(order.status || "pending")}`}
                        >
                          <option value="pending" className="bg-[#1A2235] text-amber-500">En attente</option>
                          <option value="processing" className="bg-[#1A2235] text-blue-500">En cours</option>
                          <option value="completed" className="bg-[#1A2235] text-[#00D26A]">Terminé</option>
                          <option value="cancelled" className="bg-[#1A2235] text-[#FF2D55]">Annulé</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
