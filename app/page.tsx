"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-6 md:px-10">
        
        {/* HEADER */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/images/logo.png"
              alt="Hoyo19 logo"
              className="h-30 w-30 rounded-full object-cover"
            />
            <div>
              <p className="text-sm tracking-[0.2em] text-orange-500">
                HOYO19 S.R.L.
              </p>
              <p className="text-xs text-white/60">
                Trading • Mining • Export
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#" className="hover:text-white">Trade</a>
            <a href="#" className="hover:text-white">Mining</a>
            <a href="#" className="hover:text-white">Export</a>
          </nav>

          <button className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80">
            EN
          </button>
        </header>

        {/* HERO */}
        <section className="grid min-h-[85vh] items-start gap-12 py-10 md:grid-cols-[1.2fr_1fr]">          
          {/* LEFT */}
          <div className="max-w-[720px]">
            <p className="mb-5 text-sm text-orange-500">
              Advanced mineral trading and mining solutions
            </p>

            <h1 className="text-[86px] md:text-[58px] font-semibold leading-[0.9] tracking-tight">
  <span className="block">Global Mineral Trade.</span>
  <span className="block">Built for Scale.</span>
</h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 md:text-lg">
              Hoyo19 is a modern trading and mining company focused on mineral
              extraction, responsible operations, and reliable global export.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02]">
                Explore Our Minerals
              </button>
              <button className="rounded-full border border-white/15 px-6 py-3 text-sm text-white/80 transition hover:border-orange-500 hover:text-white">
                Our Company
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/55">
              <span>Responsible Mining</span>
              <span>Global Export</span>
              <span>Trusted Operations</span>
            </div>
          </div>

          {/* RIGHT (VISUAL) */}
          <div className="relative">
<div className="relative h-[520px] overflow-hidden rounded-[32px] border border-orange-500/20 bg-[#0b0b0b] shadow-[0_0_120px_rgba(255,98,0,0.25)]">              {/* BACKGROUND */}
              <img
                src="/images/background.png"
                alt="background"
                className="absolute inset-0 w-full h-full object-cover rounded-3xl"
              />

              {/* EXCAVATOR */}
              <motion.img
                src="/images/excavator.png"
                alt="excavator"
                className="absolute bottom-32 right-62 w-60"
                animate={{ x: [0,8, 0], y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* TRUCK */}
              <motion.img
                src="/images/truck.png"
                alt="truck"
                className="absolute bottom-26 left-55 w-40"
                animate={{ x: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              {/* MINER */}
              <motion.img
                src="/images/miner.png"
                alt="miner"
                className="absolute bottom-48 left-85 w-20"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />

              {/* OVERLAY CARDS */}
              <div className="absolute top-6 left-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 px-5 py-4 backdrop-blur-xl shadow-[0_0_30px_rgba(255,98,0,0.25)]">
  <p className="text-xs text-white/50">Production</p>
  <p className="text-xl font-semibold text-orange-500 drop-shadow-[0_0_10px_rgba(255,98,0,0.6)]">
    12,540 t
  </p>
</div>

              <div className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 px-5 py-4 backdrop-blur-xl shadow-[0_0_30px_rgba(255,98,0,0.25)]">
  <p className="text-xs text-white/50">Quality Assurance</p>
  <p className="text-xl font-semibold text-white">
    100% Tested
  </p>
</div>

<div className="absolute top-20 right-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 px-5 py-4 backdrop-blur-xl shadow-[0_0_30px_rgba(255,98,0,0.25)]">
  <p className="text-xs text-white/50">Export Destinations</p>
  <p className="text-xl font-semibold text-orange-500 drop-shadow-[0_0_10px_rgba(255,98,0,0.6)]">
    18+
  </p>
</div>

            </div>
          </div>
        </section>

        {/* CARDS */}
        <section className="grid gap-5 pb-10 md:grid-cols-3">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-lg font-medium">Browse Our Minerals</p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              High-quality minerals ready for trade and export.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-lg font-medium">Our Mining Process</p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Advanced operations built for efficiency and responsibility.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-lg font-medium">Global Export</p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Strong logistics and dependable international delivery.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}