import Link from 'next/link'
import Layout from '../components/Layout'

export default function Home() {
  return (
    <Layout>
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-4">CaptionSpark — AI captions & hashtags for creators</h1>
        <p className="text-gray-600 mb-6">Generate social captions, hashtags and post ideas in seconds. Start free, upgrade for more monthly usage.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-6 bg-white rounded shadow">
            <h3 className="font-semibold">Starter — $7 / month</h3>
            <p className="text-sm text-gray-600">Up to 200 generations / month</p>
            <Link href="/api/checkout_session?price=price_monthly_starter">
              <a className="mt-4 inline-block bg-indigo-600 text-white px-4 py-2 rounded">Subscribe</a>
            </Link>
          </div>
          <div className="p-6 bg-white rounded shadow">
            <h3 className="font-semibold">Pro — $20 / month</h3>
            <p className="text-sm text-gray-600">Up to 2,000 generations / month + priority support</p>
            <Link href="/api/checkout_session?price=price_monthly_pro">
              <a className="mt-4 inline-block bg-indigo-600 text-white px-4 py-2 rounded">Subscribe</a>
            </Link>
          </div>
        </div>

        <Link href="/dashboard"><a className="text-indigo-600 font-medium">Try the generator →</a></Link>
      </div>
    </Layout>
  )
}
