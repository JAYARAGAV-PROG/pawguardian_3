'use client'
import { motion } from 'framer-motion'

const items = [
  { title: 'On‑device AI', desc: 'TFLite models for skin, coat, eye diseases. Private by default.' },
  { title: 'Immutable Donor Registry', desc: 'Blockchain‑backed consent & traceability.' },
  { title: 'Outbreak Heatmaps', desc: 'Anomaly detection on time‑series reports.' },
  { title: 'Vet Dashboard', desc: 'Role‑based tools for matches, alerts, reports.' }
]

export default function FeatureGrid() {
  return (
    <section id="features" className="mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }} className="rounded-3xl p-6 bg-white/5 border border-white/10 backdrop-blur">
              <div className="text-xl font-bold mb-2">{it.title}</div>
              <div className="opacity-80 text-sm">{it.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
