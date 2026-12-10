let sharedAudioCtx: AudioContext | null = null

const getAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null
  const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext
  if (!AudioCtxClass) return null

  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    sharedAudioCtx = new AudioCtxClass()
  }

  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch((err) => console.warn('Could not resume AudioContext:', err))
  }

  return sharedAudioCtx
}

// Ensure audio context and speech synthesis are initialized on first user interaction
if (typeof window !== 'undefined') {
  const unlockAudio = () => {
    try {
      const ctx = getAudioContext()
      if (ctx && ctx.state === 'suspended') {
        ctx.resume()
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices()
      }
    } catch {}
    window.removeEventListener('click', unlockAudio)
    window.removeEventListener('keydown', unlockAudio)
    window.removeEventListener('touchstart', unlockAudio)
  }

  window.addEventListener('click', unlockAudio, { passive: true })
  window.addEventListener('keydown', unlockAudio, { passive: true })
  window.addEventListener('touchstart', unlockAudio, { passive: true })
}

export const playChime = (): Promise<void> => {
  return new Promise((resolve) => {
    try {
      const audioCtx = getAudioContext()
      if (!audioCtx) {
        resolve()
        return
      }

      const now = audioCtx.currentTime

      // First tone: D5
      const osc1 = audioCtx.createOscillator()
      const gain1 = audioCtx.createGain()
      osc1.type = 'sine'
      osc1.frequency.setValueAtTime(587.33, now)
      gain1.gain.setValueAtTime(0.3, now)
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.5)
      osc1.connect(gain1)
      gain1.connect(audioCtx.destination)
      osc1.start(now)
      osc1.stop(now + 0.5)

      // Second harmonic tone: A5
      const osc2 = audioCtx.createOscillator()
      const gain2 = audioCtx.createGain()
      osc2.type = 'sine'
      osc2.frequency.setValueAtTime(880, now + 0.2)
      gain2.gain.setValueAtTime(0, now)
      gain2.gain.setValueAtTime(0.4, now + 0.2)
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.9)
      osc2.connect(gain2)
      gain2.connect(audioCtx.destination)
      osc2.start(now + 0.2)
      osc2.stop(now + 0.9)

      setTimeout(() => {
        resolve()
      }, 950)
    } catch (e) {
      console.warn('Audio chime could not play:', e)
      resolve()
    }
  })
}

const getAvailableVoices = (): Promise<SpeechSynthesisVoice[]> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve([])
      return
    }

    const voices = window.speechSynthesis.getVoices()
    if (voices.length > 0) {
      resolve(voices)
      return
    }

    // Voices might load asynchronously in Chromium
    const onVoicesChanged = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged)
      resolve(window.speechSynthesis.getVoices())
    }
    window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged)

    setTimeout(() => {
      window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged)
      resolve(window.speechSynthesis.getVoices())
    }, 500)
  })
}

const findVoice = async (langPrefix: string): Promise<SpeechSynthesisVoice | null> => {
  const voices = await getAvailableVoices()
  const lower = langPrefix.toLowerCase()
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith(lower)) ||
    voices.find((v) => v.lang.toLowerCase().includes(lower)) ||
    null
  )
}

const speakUtterance = async (text: string, lang: string): Promise<void> => {
  return new Promise(async (resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve()
      return
    }

    try {
      const synth = window.speechSynthesis

      // Chromium bug: resume if paused
      if (synth.paused) {
        synth.resume()
      }

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.rate = 0.9
      utterance.pitch = 1.0

      const voice = await findVoice(lang)
      if (voice) {
        utterance.voice = voice
      }

      let finished = false
      let intervalId: any = null

      const done = () => {
        if (!finished) {
          finished = true
          if (intervalId) clearInterval(intervalId)
          resolve()
        }
      }

      utterance.onend = () => done()
      utterance.onerror = (e) => {
        console.warn(`Speech synthesis error for [${lang}]:`, e)
        done()
      }

      // Keep speech synthesis active in Chrome for longer utterances
      intervalId = setInterval(() => {
        if (synth.speaking && !synth.paused) {
          synth.pause()
          synth.resume()
        }
      }, 5000)

      // Fallback timeout
      setTimeout(() => done(), 7000)

      synth.speak(utterance)
    } catch (e) {
      console.warn(`Speech error:`, e)
      resolve()
    }
  })
}

/**
 * Announce ticket call in French then in Arabic
 * Optional patient name included if provided / enabled
 */
export const announceTicket = async (ticket: {
  number: number
  patientName?: string | null
  showPatientName?: boolean
}) => {
  if (typeof window === 'undefined') return

  // 1. Always play chime first
  try {
    playChime()
  } catch (err) {
    console.warn('Chime failed:', err)
  }

  // Allow chime sound to start before speaking
  await new Promise((res) => setTimeout(res, 900))

  if (!('speechSynthesis' in window)) {
    return
  }

  try {
    const synth = window.speechSynthesis
    synth.cancel()

    const includeName = Boolean(ticket.showPatientName && ticket.patientName?.trim())
    const name = ticket.patientName?.trim() || ''

    // 1. French announcement: "Numéro 12" or "Numéro 12, John Doe"
    const textFr = includeName
      ? `Appel pour le numéro ${ticket.number}, ${name}`
      : `Appel pour le numéro ${ticket.number}`

    // 2. Arabic announcement: "الرقم 12" or "الرقم 12، John Doe"
    const textAr = includeName
      ? `نداء للرقم ${ticket.number}، ${name}`
      : `نداء للرقم ${ticket.number}`

    await speakUtterance(textFr, 'fr-FR')
    await new Promise((res) => setTimeout(res, 300))
    await speakUtterance(textAr, 'ar-SA')
  } catch (err) {
    console.warn('Announce speech failed:', err)
  }
}


