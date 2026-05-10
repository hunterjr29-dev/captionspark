import Layout from '../components/Layout'
import Generator from '../components/Generator'
import { getSession, useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/api/auth/signin')
    }
  }, [status, router])

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Caption Generator</h2>
        <p className="text-sm text-gray-600 mb-4">Generate captions and hashtags with AI. Signed in as {session?.user?.email}</p>
        <Generator />
      </div>
    </Layout>
  )
}
