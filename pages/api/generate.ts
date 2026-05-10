import type { NextApiRequest, NextApiResponse } from 'next'

type Data = { text?: string; error?: string }

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { prompt, tone } = req.body
  if (!prompt || typeof prompt !== 'string') return res.status(400).json({ error: 'prompt required' })

  const openaiKey = process.env.OPENAI_API_KEY
  if (!openaiKey) return res.status(500).json({ error: 'OpenAI key not configured' })

  const system = `You are an expert social media copywriter. Generate a short caption (1-3 sentences) and 5 hashtags. Tone: ${tone}. Provide caption, then hashtags on a new line.`

  try {
    const body = {
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: `Post description: ${prompt}\n\nReturn: caption then hashtags.` }
      ],
      max_tokens: 200,
      temperature: 0.8
    }

    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiKey}`
      },
      body: JSON.stringify(body)
    })

    if (!r.ok) {
      const errText = await r.text()
      return res.status(502).json({ error: 'OpenAI error: ' + errText })
    }

    const data = await r.json()
    const text = data?.choices?.[0]?.message?.content ?? ''
    return res.status(200).json({ text })
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Unknown error' })
  }
}
