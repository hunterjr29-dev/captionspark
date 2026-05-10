import type { NextApiRequest, NextApiResponse } from 'next'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-11-15' })

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const email = String(req.query.email || '')
  if (!email) return res.status(400).json({ error: 'email required' })
  try {
    const customers = await stripe.customers.list({ email, limit: 1 })
    const customer = customers.data[0]
    if (!customer) return res.status(200).json({ subscription: null })
    const subs = await stripe.subscriptions.list({ customer: customer.id, limit: 10 })
    return res.status(200).json({ customer, subscriptions: subs.data })
  } catch (err: any) {
    return res.status(500).json({ error: err.message })
  }
}
