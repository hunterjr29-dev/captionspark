import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'
import React from 'react'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/"><a className="text-xl font-bold">CaptionSpark</a></Link>
          <nav className="space-x-4">
            <Link href="/"><a>Home</a></Link>
            <Link href="/dashboard"><a>Generator</a></Link>
            <Link href="/billing"><a>Billing</a></Link>
            {session ? (
              <button onClick={() => signOut()} className="ml-2 text-sm">Sign out</button>
            ) : (
              <Link href="/api/auth/signin"><a className="ml-2 text-sm">Sign in</a></Link>
            )}
          </nav>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
