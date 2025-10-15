'use client'
import Button from './ui/Button'

export default function CTA() {
  const subscribe = async () => {
    const res = await fetch('/api/checkout', { method: 'POST' })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else alert(data.error || 'Payment init failed')
  }
  const stripeEnabled = process.env.NEXT_PUBLIC_STRIPE_ENABLED === '1'
  return (
    <section className="mt-24">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-black">Go Premium</h2>
          <p className="opacity-80 mt-2">Unlock advanced predictions, priority vet matching, and outbreak alerts.</p>
        </div>
        <div className="flex md:justify-end">
          {stripeEnabled ? (
            <Button onClick={subscribe}>Subscribe with Stripe</Button>
          ) : (
            <div className="text-sm opacity-80">Payments disabled in this build. Set <code>NEXT_PUBLIC_STRIPE_ENABLED=1</code> and Stripe keys in <code>.env</code> to enable.</div>
          )}
        </div>
      </div>
    </section>
  )
}
