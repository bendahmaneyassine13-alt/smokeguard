import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe, Smartphone, MessageCircle, Loader2, Zap, Truck, Clock, ShieldCheck } from "lucide-react";
import { OrderForm } from "./OrderForm";

const WHATSAPP_NUMBER = "213542791863";
const BASE_USD = 30;

const COUNTRY_CURRENCY: Record<string, { currency: string; symbol: string; flag: string }> = {
  Algeria: { currency: "DZD", symbol: "دج", flag: "🇩🇿" },
  France: { currency: "EUR", symbol: "€", flag: "🇫🇷" },
  "United States": { currency: "USD", symbol: "$", flag: "🇺🇸" },
  "United Kingdom": { currency: "GBP", symbol: "£", flag: "🇬🇧" },
  Germany: { currency: "EUR", symbol: "€", flag: "🇩🇪" },
  Morocco: { currency: "MAD", symbol: "MAD", flag: "🇲🇦" },
  Tunisia: { currency: "TND", symbol: "TND", flag: "🇹🇳" },
  Egypt: { currency: "EGP", symbol: "EGP", flag: "🇪🇬" },
  Canada: { currency: "CAD", symbol: "CA$", flag: "🇨🇦" },
  Australia: { currency: "AUD", symbol: "A$", flag: "🇦🇺" },
  Japan: { currency: "JPY", symbol: "¥", flag: "🇯🇵" },
  Brazil: { currency: "BRL", symbol: "R$", flag: "🇧🇷" },
  India: { currency: "INR", symbol: "₹", flag: "🇮🇳" },
  "Saudi Arabia": { currency: "SAR", symbol: "SAR", flag: "🇸🇦" },
  UAE: { currency: "AED", symbol: "AED", flag: "🇦🇪" },
  Spain: { currency: "EUR", symbol: "€", flag: "🇪🇸" },
  Turkey: { currency: "TRY", symbol: "₺", flag: "🇹🇷" },
  China: { currency: "CNY", symbol: "¥", flag: "🇨🇳" },
  "South Korea": { currency: "KRW", symbol: "₩", flag: "🇰🇷" },
  Switzerland: { currency: "CHF", symbol: "CHF", flag: "🇨🇭" },
};

const COUNTRIES = Object.keys(COUNTRY_CURRENCY).sort();

export function OrderSection() {
  const [country, setCountry] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selected, setSelected] = useState<{ name: string; currency: string; symbol: string; flag: string } | null>(null);
  const [convertedPrice, setConvertedPrice] = useState<number | null>(null);
  const [loadingPrice, setLoadingPrice] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (country.length < 2) { setSuggestions([]); return; }
    const m = COUNTRIES.filter((c) => c.toLowerCase().includes(country.toLowerCase())).slice(0, 6);
    setSuggestions(m);
  }, [country]);

  const selectCountry = async (name: string) => {
    const info = COUNTRY_CURRENCY[name];
    if (!info) return;
    setCountry(name);
    setSelected({ name, ...info });
    setSuggestions([]);
    setShowSuggestions(false);
    if (info.currency === "USD") { setConvertedPrice(BASE_USD); return; }
    setLoadingPrice(true);
    try {
      const res = await fetch(`https://open.er-api.com/v6/latest/USD`);
      const data = await res.json();
      const rate = data.rates?.[info.currency];
      setConvertedPrice(rate ? Math.round(BASE_USD * rate) : BASE_USD);
    } catch { setConvertedPrice(BASE_USD); }
    finally { setLoadingPrice(false); }
  };



  return (
    <section id="order" className="py-24 relative overflow-hidden bg-[#0A0E17]">
      {/* Strong Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FF2D55]/5 to-transparent pointer-events-none" />
      <div className="absolute -left-[20%] top-0 w-[50%] h-[50%] bg-[#FF2D55]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute -right-[20%] bottom-0 w-[50%] h-[50%] bg-[#00D26A]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF2D55]/10 border border-[#FF2D55]/30 text-[#FF2D55] font-bold text-sm mb-6 uppercase tracking-widest shadow-[0_0_20px_rgba(255,45,85,0.2)]">
            <Zap className="w-4 h-4 animate-pulse" /> Offre Exclusive
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-[#E8EDF5] mb-6 drop-shadow-lg">
            🛒 Commandez maintenant
          </h2>
          <p className="text-[#8B9AB0] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            N'attendez pas qu'il soit trop tard. Équipez votre maison avec SmokeGuard aujourd'hui. 
            Remplissez le formulaire pour une expédition immédiate.
          </p>
          
          {/* Urgency & Trust Elements */}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mt-8">
            <div className="flex items-center gap-2.5 text-[#E8EDF5] font-semibold bg-[#111827] px-5 py-3 rounded-xl border border-[#00D26A]/30 shadow-lg shadow-[#00D26A]/10">
              <Truck className="w-5 h-5 text-[#00D26A]" /> Livraison Rapide
            </div>
            <div className="flex items-center gap-2.5 text-[#E8EDF5] font-semibold bg-[#111827] px-5 py-3 rounded-xl border border-amber-500/30 shadow-lg shadow-amber-500/10">
              <Clock className="w-5 h-5 text-amber-500" /> Stock Limité
            </div>
            <div className="flex items-center gap-2.5 text-[#E8EDF5] font-semibold bg-[#111827] px-5 py-3 rounded-xl border border-[#0A84FF]/30 shadow-lg shadow-[#0A84FF]/10">
              <ShieldCheck className="w-5 h-5 text-[#0A84FF]" /> Paiement à la livraison
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Form (Wider) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 w-full"
          >
            <OrderForm />
          </motion.div>

          {/* Right Column: Pricing & Contact */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 w-full flex flex-col gap-8"
          >
            {/* Currency Converter */}
            <div className="app-card rounded-[2rem] p-8 flex flex-col gap-6 shadow-2xl border border-[#2A3750]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0A84FF]/10 border border-[#0A84FF]/20 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-[#0A84FF]" />
                </div>
                <div>
                  <div className="text-base font-bold text-[#E8EDF5]">Prix par pays</div>
                  <div className="text-[11px] text-[#8B9AB0] tracking-wide uppercase">Taux en temps réel</div>
                </div>
              </div>

              {/* Country input */}
              <div className="relative">
                <input
                  type="text"
                  value={country}
                  onChange={(e) => { setCountry(e.target.value); setShowSuggestions(true); setSelected(null); }}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Entrez votre pays..."
                  className="w-full px-5 py-4 rounded-xl text-[#E8EDF5] placeholder:text-[#4A5568] text-base focus:outline-none focus:border-[#00D26A] focus:ring-1 focus:ring-[#00D26A] transition-all"
                  style={{ background: "#1A2235", border: "1px solid #2A3750" }}
                />
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full mt-2 left-0 right-0 rounded-xl overflow-hidden z-20 shadow-2xl border border-[#2A3750] bg-[#111827]">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => selectCountry(s)}
                        className="w-full text-left px-5 py-3 text-base text-[#E8EDF5] flex items-center gap-3 transition-colors hover:bg-[#1A2235]"
                      >
                        <span className="text-xl">{COUNTRY_CURRENCY[s].flag}</span>
                        <span className="font-medium">{s}</span>
                        <span className="ml-auto text-xs font-bold text-[#8B9AB0]">{COUNTRY_CURRENCY[s].currency}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Price display */}
              <div className="rounded-2xl p-6 text-center shadow-inner" style={{ background: "#1A2235", border: "1px solid #2A3750" }}>
                {loadingPrice ? (
                  <div className="flex items-center justify-center gap-3 text-[#8B9AB0] text-base py-4">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Calcul du prix...
                  </div>
                ) : selected && convertedPrice !== null ? (
                  <>
                    <div className="text-xs text-[#8B9AB0] tracking-widest uppercase mb-3">{selected.flag} {selected.name}</div>
                    <div className="text-5xl font-extrabold font-display text-[#00D26A] tracking-tight mb-2 drop-shadow-sm">
                      {convertedPrice.toLocaleString()} <span className="text-3xl">{selected.symbol}</span>
                    </div>
                    <div className="text-xs text-[#8B9AB0]">≈ ${BASE_USD} USD · Taux en direct</div>
                  </>
                ) : (
                  <>
                    <div className="text-xs text-[#8B9AB0] tracking-widest uppercase mb-3">Prix de base</div>
                    <div className="text-5xl font-extrabold font-display text-[#E8EDF5] tracking-tight mb-2 drop-shadow-sm">
                      ${BASE_USD} <span className="text-3xl text-[#8B9AB0]">USD</span>
                    </div>
                    <div className="text-xs text-[#8B9AB0]">Sélectionnez votre pays pour le prix local</div>
                  </>
                )}
              </div>
            </div>

            {/* Algeria Payment & WhatsApp */}
            <div className="app-card-danger rounded-[2rem] p-8 flex flex-col gap-6 shadow-2xl border border-[#FF2D55]/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF2D55]/10 rounded-full blur-[40px] pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#00D26A]/10 border border-[#00D26A]/20 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-[#00D26A]" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-[#E8EDF5]">🇩🇿 Paiement Algérie</div>
                    <div className="text-[11px] text-[#8B9AB0] tracking-wide uppercase">Edahabia · BaridiMob</div>
                  </div>
                </div>
                
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour, je veux payer par Edahabia ou BaridiMob pour le Smart Fire Alarm Arduino.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 py-4 rounded-xl text-white text-base font-bold transition-all hover:scale-[1.02] shadow-lg"
                  style={{ background: "#25D366", boxShadow: "0 8px 25px rgba(37,211,102,0.3)" }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Contacter via WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
