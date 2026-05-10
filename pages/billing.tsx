import Layout from '../components/Layout'
import { useSession } from 'next-auth/react'
import useSWR from 'swr'
import axios from 'axios'
import React from 'react'

const fetcher = (url: string) => axios.get(url).then(r => r.data)

export default function Billing() {
  const { data: session } = useSession()
  const email = session?.user?.email
  const { data, error } = useSWR(email ? `/api/subscription_status?email=${encodeURIComponent(email)}` : null, fetcher)

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Billing</h2>
        <p className="mb-4 text-sm text-gray-600">Email: {email}</p>

        {!email && <p>Please sign in to view billing.</p>}
        {data && (
          <div className="bg-white p-6 rounded shadow">
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}
        {error && <p className="text-red-500">Error loading billing info</p>}
      </div>
    </Layout>
  )
}
