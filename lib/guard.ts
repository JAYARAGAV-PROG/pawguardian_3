import { getServerSession } from "next-auth"
import type { Session } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export type Role = "USER" | "VET" | "ADMIN"

export async function requireSession(): Promise<Session> {
  const session = await getServerSession(authOptions as any)
  if (!session) {
    // redirect() throws; code after this line is unreachable
    redirect("/sign-in")
  }
  return session as Session
}

export function hasRole(session: Session | null | undefined, roles: Role[]) {
  const r = session?.user?.role as Role | undefined
  return !!r && roles.includes(r)
}
