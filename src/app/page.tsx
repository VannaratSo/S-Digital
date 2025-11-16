import AboutUs from "@/components/AboutUs";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

import Navbar from "@/components/Navbar";


export default function Home() {
  return (
    <main className="bg-white dark:bg-black min-h-screen transition-colors duration-300">
      <Navbar />
      <Hero />
      <AboutUs />
      <FAQ />
      <Footer />
    </main>
  );
}
