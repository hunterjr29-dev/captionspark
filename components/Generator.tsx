import React, { useState } from 'react'
import axios from 'axios'

export default function Generator() {
  const [prompt, setPrompt] = useState('')
  const [tone, setTone] = useState('friendly')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setResult('')
    try {
      const res = await axios.post('/api/generate', { prompt, tone })
      setResult(res.data.text)
    } catch (err: any) {
      setResult('Error generating caption: ' + (err?.response?.data?.error || err.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <form onSubmit={handleGenerate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Describe the post or image</label>
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} className="mt-1 block w-full border rounded p-2" rows={3} placeholder="e.g., sunset at the lake, promoting new skate shoes" />
        </div>
        <div>
          <label className="block text-sm font-medium">Tone</label>
          <select value={tone} onChange={(e) => setTone(e.target.value)} className="mt-1 border rounded p-2">
            <option value="friendly">Friendly</option>
            <option value="funny">Funny</option>
            <option value="professional">Professional</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <button disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded">
            {loading ? 'Generating...' : 'Generate Caption'}
          </button>
          <a href="/billing" className="text-sm text-gray-500">Manage subscription</a>
        </div>
      </form>

      {result && (
        <div className="mt-6">
          <h4 className="font-semibold">Generated</h4>
          <pre className="whitespace-pre-wrap bg-gray-100 p-4 rounded mt-2">{result}</pre>
        </div>
      )}
    </div>
  )
}
