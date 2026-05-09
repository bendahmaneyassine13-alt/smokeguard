import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Product } from "@/components/Product";
import { Guide } from "@/components/Guide";
import { Project } from "@/components/Project";
import { Comments } from "@/components/Comments";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { OrderSection } from "@/components/OrderSection";

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-[#00D26A]/20 selection:text-[#00D26A]" style={{ background: "#0A0E17", color: "#E8EDF5" }}>
      <Navbar />

      <main>
        <Hero />
        <OrderSection />
        <Product />
        <Guide />
        <Project />
        <Comments />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
