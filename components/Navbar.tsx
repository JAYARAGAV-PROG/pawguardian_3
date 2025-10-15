'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function Navbar() {
  const { data: session } = useSession()
  const userLabel = session?.user?.name || session?.user?.email

  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-black/20 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-black text-xl">PawGuardian</Link>
        <div className="flex gap-6 text-sm items-center">
          <Link href="/dashboard" className="opacity-80 hover:opacity-100">Dashboard</Link>
          <Link href="/map" className="opacity-80 hover:opacity-100">Map</Link>
          <Link href="/pricing" className="opacity-80 hover:opacity-100">Pricing</Link>
          {userLabel ? (
            <>
              <span className="opacity-80 hidden sm:inline">Hi, {userLabel}</span>
              <button className="opacity-80 hover:opacity-100" onClick={() => signOut({ callbackUrl: '/' })}>
                Sign out
              </button>
            </>
          ) : (
            <Link href="/sign-in" className="opacity-80 hover:opacity-100">Sign in</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
