import type { NextApiRequest, NextApiResponse } from 'next'
import Stripe from 'stripe'

export const config = { api: { bodyParser: false } }

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-11-15' })
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || ''

import getRawBody from 'raw-body'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const buf = await getRawBody(req)
  const sig = (req.headers['stripe-signature'] as string) || ''

  try {
    const event = stripe.webhooks.constructEvent(buf, sig, endpointSecret)
    console.log('Stripe webhook:', event.type)
    // TODO: handle subscription created/updated/canceled to sync with your DB
    res.json({ received: true })
  } catch (err: any) {
    console.error('Webhook error', err)
    res.status(400).send(`Webhook Error: ${err.message}`)
  }
}
