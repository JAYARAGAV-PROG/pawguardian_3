'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import Button from '@/components/ui/Button'

export default function SignIn() {
  const [err, setErr] = useState<string | null>(null)
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const password = (form.elements.namedItem('password') as HTMLInputElement).value
    const res = await signIn('credentials', { email, password, redirect: true, callbackUrl: '/dashboard' })
    if ((res as any)?.error) setErr('Sign in failed')
  }
  return (
    <div className="mx-auto max-w-sm py-10">
      <h1 className="text-3xl font-black mb-6">Sign in</h1>
      {err && <div className="mb-4 rounded-xl border border-red-400/50 bg-red-500/10 px-3 py-2 text-sm">Sign in failed</div>}
      <form onSubmit={submit} className="space-y-4">
        <input name="email" type="email" placeholder="Email" className="w-full rounded-xl bg-white/5 border border-white/10 p-3" required />
        <input name="password" type="password" placeholder="Password" className="w-full rounded-xl bg-white/5 border border-white/10 p-3" required />
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
    </div>
  )
}
