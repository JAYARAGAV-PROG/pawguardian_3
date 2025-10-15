'use client'
import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function SignUp() {
  const [loading, setLoading] = useState(false)
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setLoading(true)
    const form = e.currentTarget
    const body = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      password: (form.elements.namedItem('password') as HTMLInputElement).value
    }
    const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (!res.ok) { alert('Sign up failed'); setLoading(false); return }
    window.location.href = '/sign-in'
  }
  return (
    <div className="mx-auto max-w-sm py-10">
      <h1 className="text-3xl font-black mb-6">Create account</h1>
      <form onSubmit={submit} className="space-y-4">
        <input name="name" type="text" placeholder="Name" className="w-full rounded-xl bg-white/5 border border-white/10 p-3" />
        <input name="email" type="email" placeholder="Email" className="w-full rounded-xl bg-white/5 border border-white/10 p-3" required />
        <input name="password" type="password" placeholder="Password" className="w-full rounded-xl bg-white/5 border border-white/10 p-3" required />
        <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Creating…' : 'Sign up'}</Button>
      </form>
    </div>
  )
}
