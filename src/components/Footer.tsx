import { Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t pt-14 pb-8" style={{ borderColor: "#2A3750", background: "#0A0E17" }}>
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#FF2D55]/10 border border-[#FF2D55]/25 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#FF2D55]">
                  <path d="M12 2C8 6 6 9 6 12a6 6 0 0012 0c0-3-2-6-6-10zm0 16a4 4 0 01-4-4c0-2 1-4 4-7 3 3 4 5 4 7a4 4 0 01-4 4z"/>
                </svg>
              </div>
              <div>
                <div className="font-display font-bold text-[15px] tracking-wider text-[#E8EDF5]">
                  SMOKE<span className="text-[#FF2D55]">GUARD</span>
                </div>
                <div className="text-[9px] text-[#8B9AB0] tracking-widest">Smart Fire Detection</div>
              </div>
            </div>
            <p className="text-sm text-[#8B9AB0] leading-relaxed max-w-xs">
              Système d'alarme incendie intelligent basé sur Arduino. Protégez votre maison avec une technologie moderne et fiable.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-[11px] font-semibold text-[#8B9AB0] tracking-widest uppercase mb-4">Navigation</div>
            <nav className="flex flex-col gap-2.5">
              {["Accueil", "Produit", "Guide", "Projet", "Commander", "Commentaires", "Contact"].map((name) => {
                const map: Record<string, string> = {
                  Accueil: "#hero", Produit: "#product", Guide: "#guide",
                  Projet: "#project", Commander: "#order", Commentaires: "#comments", Contact: "#contact"
                };
                return (
                  <a key={name} href={map[name]} className="text-sm text-[#8B9AB0] hover:text-[#E8EDF5] transition-colors w-fit">
                    {name}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <div className="text-[11px] font-semibold text-[#8B9AB0] tracking-widest uppercase mb-4">Contact</div>
            <div className="flex flex-col gap-3 text-sm text-[#8B9AB0]">
              <div className="flex items-center gap-2.5">
                <div className="dot-green" />
                <span>Système actif 24/7</span>
              </div>
              <div>contact@smokeguard.dz</div>
              <div>+213 659 711 286</div>
              <div className="flex gap-3 mt-2">
                <a href="#" className="text-[#8B9AB0] hover:text-[#E8EDF5] transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-[#8B9AB0] hover:text-[#E8EDF5] transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/213659711286"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B9AB0] hover:text-[#25D366] transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-[12px] text-[#4A5568] border-t pt-6" style={{ borderColor: "#2A3750" }}>
          <p>&copy; 2026 SmokéGuard Fire Alarm System 🔥 — Tous droits réservés</p>
        </div>

      </div>
    </footer>
  );
}
