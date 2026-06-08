import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from '../config/emailjs'
import FloatingHearts from '../components/FloatingHearts'

export default function PickDatePage() {
  const navigate = useNavigate()
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [customText, setCustomText] = useState('')
  const [useCustom, setUseCustom] = useState(false)
  const [sending, setSending] = useState(false)

  const isValid = useCustom ? customText.trim().length > 0 : date && time

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isValid) return

    setSending(true)

    const payload = useCustom
      ? { date: '', time: '', customText: customText.trim() }
      : { date, time, customText: '' }

    const encoded = btoa(JSON.stringify(payload))
    const link = `${window.location.origin}/confirmed?data=${encoded}`

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          date: payload.date || 'N/A',
          time: payload.time || 'N/A',
          custom_text: payload.customText || 'N/A',
          link,
        },
        EMAILJS_PUBLIC_KEY,
      )
    } catch (err) {
      console.warn('EmailJS send failed (check your config):', err)
    }

    navigate(`/confirmed?data=${encoded}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-amber-900 to-amber-600 flex items-center justify-center relative overflow-hidden">
      <FloatingHearts />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 sm:p-10 mx-4 max-w-lg w-full animate-fade-in-up"
      >
        <h2 className="font-script text-3xl sm:text-4xl text-amber-600 text-center mb-2">
          Yay! 🎉
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Now pick when you'd like to meet up
        </p>

        <div className="flex items-center justify-center gap-3 mb-6">
          <span className={`text-sm font-medium ${!useCustom ? 'text-amber-600' : 'text-gray-400'}`}>
            Pick a date & time
          </span>
          <button
            type="button"
            onClick={() => setUseCustom(!useCustom)}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 cursor-pointer ${
              useCustom ? 'bg-amber-500' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
                useCustom ? 'translate-x-6' : ''
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${useCustom ? 'text-amber-600' : 'text-gray-400'}`}>
            Custom plan
          </span>
        </div>

        {!useCustom ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-gray-800"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-gray-800"
                required
              />
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Describe your plan
            </label>
            <textarea
              value={customText}
              onChange={e => setCustomText(e.target.value)}
              placeholder="e.g. Sunday brunch at that café by the park ☕"
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-gray-800 resize-none"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={!isValid || sending}
          className="mt-8 w-full py-3 rounded-full text-lg font-bold
                     bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg
                     hover:from-amber-600 hover:to-orange-600
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-200 cursor-pointer
                     active:scale-[0.98]"
        >
          {sending ? 'Sending...' : "It's a date! 💌"}
        </button>
      </form>
    </div>
  )
}
