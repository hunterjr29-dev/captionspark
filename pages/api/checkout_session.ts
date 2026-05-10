import type { NextApiRequest, NextApiResponse } from 'next'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-11-15' })

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { price } = req.query
  const priceId = String(price || process.env.DEFAULT_PRICE_ID || 'price_monthly_starter')

  const successUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/billing?session_id={CHECKOUT_SESSION_ID}`
  const cancelUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}`

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: cancelUrl
    })
    res.redirect(303, session.url || '/')
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Stripe error' })
  }
}
