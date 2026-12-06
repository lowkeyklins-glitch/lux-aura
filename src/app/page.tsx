import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050B16] text-white">

      {/* NAVIGATION */}
      <nav className="flex items-center justify-between px-5 md:px-12 py-2 border-b border-yellow-500/20">
        <Link href="/" className="text-xl md:text-2xl font-serif tracking-widest text-yellow-400">
          LUX-AURA
        </Link>

        <div className="flex gap-5 md:gap-8 text-sm md:text-base">
          <Link href="/" className="hover:text-yellow-400">Home</Link>
          <a href="#experiences" className="hover:text-yellow-400">Experiences</a>
          <a href="#about" className="hover:text-yellow-400">About</a>
          <a href="#contact" className="hover:text-yellow-400">Contact</a>
        </div>
      </nav>

      {/* LOGO HERO */}
      <section className="text-center px-1 pt-2 pb-0.1">
        <img
          src="/lux-aura-logo.png"
          alt="LUX-AURA Experiences"
          className="w-full max-w-10/50 mx-auto h-auto object-contain"
        />
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="px-2 md:px-2 py-0.5">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">

          {/* HELICOPTER */}
          <div className="border border-yellow-500/30 bg-[#0B1525] overflow-hidden">
            <div className="h-65 md:h-60 bg-[#111E30]">
              <img
                src="/helicopter.jpg"
                alt="Luxury helicopter experience"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7">
              <p className="text-yellow-400 text-xs tracking-widest">
                SKY EXPERIENCES
              </p>

              <h3 className="text-2xl md:text-3xl font-serif mt-3">
                Helicopter Tours
              </h3>

              <p className="text-gray-400 mt-4 leading-7 text-sm">
                Discover breathtaking destinations from above
                with unforgettable private helicopter experiences.
              </p>

              <Link
                href="https://helicopter-bay.vercel.app/tours"
                className="inline-block mt-7 border border-yellow-500 text-yellow-400 px-7 py-3 hover:bg-yellow-500 hover:text-black transition"
              >
                BOOK HELICOPTER
              </Link>
            </div>
          </div>

          {/* YACHT */}
          <div className="border border-yellow-500/30 bg-[#0B1525] overflow-hidden">
            <div className="h-65 md:h-60 bg-[#111E30]">
              <img
                src="/yacht.jpg"
                alt="Luxury yacht experience"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7">
              <p className="text-yellow-400 text-xs tracking-widest">
                OCEAN EXPERIENCES
              </p>

              <h3 className="text-2xl md:text-3xl font-serif mt-3">
                Luxury Yacht Rentals
              </h3>

              <p className="text-gray-400 mt-4 leading-7 text-sm">
                Enjoy exclusive yacht experiences, beautiful
                coastlines and unforgettable moments on the water.
              </p>

              <Link
                href="https://yacht-phi.vercel.app/booking"
                className="inline-block mt-7 border border-yellow-500 text-yellow-400 px-2 py-3 hover:bg-yellow-500 hover:text-black transition"
              >
                EXPLORE YACHTS
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="text-center px-6 py-20 bg-[#091323]">
        <p className="text-yellow-400 tracking-widest text-sm">
          ABOUT LUX-AURA
        </p>

        <h2 className="text-3xl md:text-4xl font-serif mt-4">
          Beyond Expectations
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-8">
          LUX-AURA EXPERIENCES brings together exceptional
          luxury travel and adventure experiences.
          From the skies to the open waters, discover
          a different level of exclusivity.
        </p>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="text-center px-5 py-12 border-t border-yellow-500/20">
        <h2 className="text-yellow-400 text-2xl font-serif">
          LUX-AURA
        </h2>

        <p className="text-gray-400 text-sm mt-3">
          Luxury Without Limits.
        </p>

        <p className="text-gray-500 text-xs mt-8">
          © 2026 LUX-AURA EXPERIENCES. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}