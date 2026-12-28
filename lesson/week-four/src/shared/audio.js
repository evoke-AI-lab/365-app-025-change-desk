// Only plays recordings. No TTS, remote fetch, generated sound, persistent storage or microphone on load.
import { tx, toast } from './ui.js'
export const mp3 = (bytes) => 'data:audio/mpeg;base64,' + bytes
let active = null
export function stop() {
  if (!active) return
  active.pause()
  active.onended = null
  active.ontimeupdate = null
  active.onerror = null
  active.removeAttribute('src')
  active.load()
  active = null
}
export function play(urls, { rate = 1, start = () => {}, tick = () => {}, end = () => {} } = {}) {
  stop()
  if (!urls.length) return
  const audio = new Audio()
  active = audio
  let k = 0
  const fail = () => {
    if (active !== audio) return
    stop()
    end(false)
    toast(
      tx("ke581eed0a538"),
    )
  }
  const run = () => {
    if (active !== audio) return
    if (k === urls.length) {
      stop()
      end(true)
      return
    }
    audio.src = urls[k]
    audio.playbackRate = rate
    audio.ontimeupdate = () => tick(k, audio.currentTime, audio.duration)
    audio.onended = () => {
      k++
      run()
    }
    audio.onerror = fail
    start(k)
    audio.play().catch(fail)
  }
  run()
  return audio
}
export async function chooseClip(file) {
  if (!file || file.size > 12 * 1024 * 1024 || !/^audio\/|^video\/mp4/.test(file.type)) throw Error()
  const url = URL.createObjectURL(file)
  try {
    const a = new Audio()
    await new Promise((ok, no) => {
      const timeout = setTimeout(no, 10000)
      a.onloadedmetadata = () => {
        clearTimeout(timeout)
        ok()
      }
      a.onerror = () => {
        clearTimeout(timeout)
        no()
      }
      a.preload = 'metadata'
      a.src = url
    })
    if (!Number.isFinite(a.duration) || a.duration > 90 || a.duration < 0.2) throw Error()
    return url
  } catch {
    URL.revokeObjectURL(url)
    throw Error()
  }
}
