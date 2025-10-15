'use client'
import { motion } from 'framer-motion'
import Button from './ui/Button'

export default function Hero() {
  return (
    <section className="pt-24">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="text-5xl font-black leading-tight">
            AI‑powered pet health &
            <span className="block bg-gradient-to-r from-cyan-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent"> transparent donations</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1, duration: .6 }} className="mt-4 text-lg opacity-90">
            Early detection, secure organ donation, and real‑time zoonotic risk alerts in one beautiful experience.
          </motion.p>
          <div className="mt-8 flex gap-4">
            <Button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>Explore features</Button>
            <a href="/sign-up" className="underline underline-offset-4 opacity-90 hover:opacity-100">Create account →</a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6 }} className="aspect-video rounded-3xl bg-gradient-to-tr from-indigo-500/30 via-pink-500/20 to-cyan-400/20 p-[2px]">
          <div className="w-full h-full rounded-3xl bg-slate-950/60 grid place-items-center text-center p-10">
            <div className="text-sm opacity-80">Outbreak map preview — see <strong>Map</strong> page</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
