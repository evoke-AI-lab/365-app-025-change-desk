// icons: Headphones Pause RotateCcw Play SkipBack Rewind Music2 ArrowRight CalendarClock Mail Pin AudioLines Volume2 FileText Paperclip CalendarDays FileCheck2 ArrowUpRight Copy MailCheck MessagesSquare CircleStop Upload PencilLine ListChecks
import {
  $,
  $$,
  icon,
  btn,
  ib,
  tx,
  esc,
  en,
  modal,
  chosen,
  show,
  toast,
  run,
  listen,
  cleanup,
  download,
} from '../shared/ui.js'
import { poster, box, text } from '../shared/art.js'
import { copy, asText } from '../shared/local.js'
import { mp3, play, stop, chooseClip } from '../shared/audio.js'
import {
  nextLesson,
  initial,
  cases,
  fields,
  clean,
  marker,
  lineAt,
  example,
  evaluate,
  ics,
  lengths,
} from './model.js'
import { files, waves } from './audio.js'
import atlas from '../../art/inbox.webp'
let s = initial(),
  field = 0,
  rate = 1,
  cue = 0,
  subtitles = false,
  replacements = {}
const id = () => s.case,
  c = () => cases[id()],
  r = () => s.records[id()],
  lab = (j) => fields[j][+en()]
const checked = () => evaluate(id(), r()),
  ready = () => r().submitted && checked().every((x) => x.ok)
const value = (j) => c().fields[j].options[r().values[j]] || '—'
const url = (n) => {
  const [t, k] = c().clips[n - 1]
  return replacements[id() + '-' + n] || mp3(files[t][k])
}
const times = (n) => {
  const [t, k] = c().clips[n - 1]
  return lengths['' + t + k]
}
const mark = (n) => {
  if (n === 0) return tx("ked985fd125a7")
  if (replacements[id() + '-' + n] || replacements[id() + '-' + (n % 2 ? n : n - 1)])
    return marker(id(), n).split(' ·')[0] + '*'
  return marker(id(), n)
}
function top() {
  return `<div class="radioBar"><div class="actions"><span class="caseNo">0${id() + 1} / 04</span><label><span class="sr">${tx("kf7dbaf987214")}</span><select id="case">${cases.map((v, i) => `<option value="${i}" ${i === id() ? 'selected' : ''}>${en() ? v.name : v.zh}</option>`).join('')}</select></label><span class="forWhom">To　${c().for}</span></div>${btn('assist', s.scaffold ? tx("ke1872fc6fe7b") : tx("kd2d56eba8c4e"), s.scaffold ? 'Eye' : 'EyeOff', 'ghost', chosen(s.scaffold))}</div>`
}
function flyer() {
  const rec = c()
  return `<article class="flyer" lang="en"><div class="railArt" style="background-image:url(${atlas});background-position:${position(id())}"></div>
 <div class="flyerCopy"><div class="over"><span>${rec.from}</span><span>ORIGINAL　 /　 0${id() + 1}</span></div><h2>${rec.name}</h2><div class="flyerTo">To　${rec.for}</div>
 <dl>${rec.poster.map((x, i) => `<div><dt>${fields[i][1]}</dt><dd>${x}</dd></div>`).join('')}</dl></div></article>`
}
function position(i) {
  return (i % 2 ? 99.55 : 0.45) + '% ' + (i > 1 ? 99 : 1) + '%'
}
function waveform(n) {
  const [t, j] = c().clips[n - 1]
  if (replacements[id() + '-' + n])
    return `<div class="localClip">${icon('Volume2')} ${tx("k3128f354aa55")}</div>`
  return `<div class="wave" aria-hidden="true" id="wave${n}">${waves[t][j].map((k, i) => `<i style="height:${Math.max(6, k)}%"></i>`).join('')}</div>`
}
function player() {
  const clip = (n) => `<section class="lineClip" data-cue="${n}">
  <div class="clipControls">
   <button class="barButton" aria-label="${tx("k7e4371e96fe5")} ${mark(n)}" data-act="cue:${n}" ${chosen(cue === n)}><span class="timeCode">${icon('Play', 15)}${mark(n).split(' ·')[0]}</span>${waveform(n)}</button>
   ${ib('attach:' + n, tx("kfe991c8e5383") + ' ' + mark(n), 'Upload', 'ghost')}
  </div><p class="spoken" lang="en" ${subtitles ? '' : 'hidden'}>${esc(lineAt(id(), n))}</p></section>`
  const mail = (k) => `<div class="mail">
  <div class="actions between">
   <div class="caller"><b>${k ? 'B' : 'A'}</b><div><strong>${k ? tx("kfe48f01cb5a3") : tx("kbd5a4bd48c25")}</strong><span>${c().stamps[k]}</span></div></div>
   ${btn('memo:' + k, k ? tx("k002078ebf128") : tx("kd679d8a5fdbe"), 'Play', 'small')}
  </div>
 ${clip(k * 2 + 1)}${clip(k * 2 + 2)}</div>`
  return `<section class="console">
 <div class="inboxTitle"><div><div class="callSign"><i></i> 02　/　VOICEMAIL</div>
 <h2>${tx("k6c0d1d20520b")}</h2></div>
 <div class="actions">${btn('slow', rate === 1 ? '1×' : '0.8×', '', 'small', chosen(rate !== 1) + ' aria-label="' + tx("k243305c49382") + '"')}${btn('sub', tx("kcb4f668df1ed"), 'FileText', 'small', chosen(subtitles))}</div></div>
 <div class="transport"><button data-act="sequence" class="mainPlay" aria-label="${tx("kd846601e83c7")}">${icon('Play', 26)}</button>
 <div class="playTrack"><div><strong id="playState">${tx("k322e6e0aba40")}</strong><span id="soundTime">${tx("k71745ddb46e9")}</span></div>
 <input type="range" id="seek" min="0" max="1000" step="1" value="0" disabled aria-label="${tx("k6b30ef9044ca")}"></div>
 ${ib('back3', tx("k5a479d41527a"), 'Rewind', 'ghost', 'disabled')}${ib('stop', tx("k44d63313c333"), 'CircleStop', 'ghost', 'disabled')}</div>
 <p class="earTask">${s.scaffold ? tx("kd46988be2517") : tx("ka9cc016c55cd")}</p>
 <div class="mailStack">${mail(0)}${mail(1)}</div>
 <div class="sendCue">${btn('markClip', cue ? tx("k70f782f0fe38") + ' ' + mark(cue).split(' ·')[0] : tx("kf159e768314d"), 'Pin', 'cuePin', cue ? '' : 'disabled')}${btn('go', tx("k69c44691f2f4"), 'ArrowRight', 'solid')}</div>
 </section>`
}
let playing = null
const playerButton = () => $('[data-act="sequence"]')
const clipName = (n) => mark(n).split(' ·')[0]
const sec = (v) => (Math.round(v * 10) / 10).toFixed(1)
function stateLabel(paused) {
  const b = playerButton()
  if (!b) return
  const isActive = !!playing
  const caption = !isActive
    ? tx("k322e6e0aba40")
    : paused
      ? tx("k02f2d4ef81e6")
      : tx("k9019de5d4611")
  b.innerHTML = icon(!isActive || paused ? 'Play' : 'Pause', 26)
  b.setAttribute('aria-label', caption)
  $('#playState').textContent = caption + (isActive ? '  ·  ' + clipName(cue) : '')
  $('.transport').classList.toggle('on', isActive && !paused)
  for (const a of ['back3', 'stop']) $('[data-act="' + a + '"]').disabled = !isActive
  $('#seek').disabled = !isActive
  for (const el of $$('.lineClip'))
    el.classList.toggle('live', isActive && !paused && +el.dataset.cue === cue)
}
function noAudio() {
  playing = null
  stop()
}
function paintPosition(n, t, d) {
  if ($('#soundTime'))
    $('#soundTime').textContent =
      sec(t) +
      ' / ' +
      (Number.isFinite(d) ? sec(d) : replacements[id() + '-' + n] ? '—' : sec(times(n))) +
      ' s'
  const ratio = Number.isFinite(d) && d > 0 ? Math.min(1, t / d) : 0
  const scrub = $('#seek')
  if (scrub) {
    scrub.value = Math.round(1000 * ratio)
    scrub.setAttribute('aria-valuetext', $('#soundTime').textContent)
    scrub.style.setProperty('--played', ratio * 100 + '%')
  }
  $$('#wave' + n + ' i').forEach((el, j) =>
    el.classList.toggle('heard', ratio > 0 && j / el.parentElement.children.length <= ratio),
  )
}
function playLines(numbers) {
  noAudio()
  $$('.wave i').forEach((el) => el.classList.remove('heard'))
  const playState = { audio: null, paused: false }
  playing = playState
  playState.audio = play(numbers.map(url), {
    rate,
    start: (k) => {
      cue = numbers[k]
      if (k) paintPosition(numbers[k - 1], times(numbers[k - 1]), times(numbers[k - 1]))
      paintPosition(cue, 0, replacements[id() + '-' + cue] ? NaN : times(cue))
      $$('.barButton').forEach((el) =>
        el.setAttribute('aria-pressed', String(el.dataset.act === 'cue:' + cue)),
      )
      const use = $('[data-act="markClip"]')
      if (use) {
        use.disabled = false
        use.querySelector('span').textContent = tx("k70f782f0fe38") + ' ' + clipName(cue)
      }
      stateLabel(false)
    },
    tick: (k, t, d) => {
      if (playing === playState) paintPosition(numbers[k], t, d)
    },
    end: (ok) => {
      if (playing !== playState) return
      if (ok) paintPosition(cue, times(cue), times(cue))
      playing = null
      stateLabel(false)
      if ($('#soundTime'))
        $('#soundTime').textContent = ok ? tx("ka6e7fce0bf38") : tx("ka091b846b46e")
    },
  })
}
function playOrPause() {
  if (!playing) return playLines([1, 2, 3, 4])
  const state = playing
  state.paused = !state.paused
  if (state.paused) state.audio.pause()
  else
    state.audio.play().catch(() => {
      if (playing === state) {
        noAudio()
        stateLabel(false)
        toast(tx("k754ffab29503"))
      }
    })
  stateLabel(state.paused)
}
function jump(value) {
  const audio = playing?.audio
  if (!audio || !Number.isFinite(audio.duration)) return
  audio.currentTime = Math.min(audio.duration - 0.01, Math.max(0, value))
  paintPosition(cue, audio.currentTime, audio.duration)
}
function useCue() {
  if (!cue) return
  if (playing && !playing.paused) playOrPause()
  modal(
    tx("kafcfabb94519"),
    `<div class="stack"><div class="actions">${icon('Headphones')}<strong>${mark(cue)}</strong></div>
  ${subtitles ? `<p lang="en">${esc(lineAt(id(), cue))}</p>` : ''}
  <p class="note">${tx("k1fbbcc368e47")}</p>
  ${fields.map((_, j) => btn('carry:' + j, lab(j) + '　·　' + c().poster[j], r().refs[j].includes(cue) ? 'Check' : 'Pin', 'carryHere')).join('')}</div>`,
  )
}
function desk() {
  return top() + `<div class="radioGrid inboxDesk">${flyer()}${player()}</div>`
}
function evidence(j, n) {
  const selected = r().refs[j].includes(n)
  return `<div class="evidence ${selected ? 'pinned' : ''}">${n ? ib('single:' + n, tx("ke62ffd89d859") + ' ' + mark(n), 'Play', 'square') : ib('paper', tx("ked985fd125a7"), 'FileText')}${btn('pin:' + n, mark(n), selected ? 'Check' : 'Pin', 'grow', chosen(selected))}</div>`
}
function feedback(j) {
  if (!r().submitted) return ''
  const res = checked()[j]
  return `<div class="judge ${res.ok ? 'ok' : ''}" role="status">${icon(res.ok ? 'CircleCheck' : 'CircleAlert')}<p>${res.ok ? c().fields[j].why[+en()] : res.value ? tx("kd2f73ce4f76a") : tx("kce03ddceab9b")}</p></div>`
}
function calendar() {
  const status = checked(),
    rec = r()
  return (
    top() +
    `<div class="planGrid">
 <section class="panel stack pad"><div class="actions between"><h2>${tx("k2bbeeb6bf8e7")}</h2>${btn('paper', tx("k9424d9023484"), 'FileText', 'small')}</div>
 <div class="planned">${fields.map((f, j) => `<button type="button" data-act="field:${j}" ${chosen(j === field)}><b>${j + 1}</b><span><em>${lab(j)} · ${tx("kce92e4f584c4")} ${c().poster[j]}</em><strong>${value(j)}</strong><small>${r().refs[j].map(mark).join('　') || tx("k06ceef3e8d7f")}</small></span>${rec.submitted ? icon(status[j].ok ? 'CircleCheck' : 'CircleAlert') : icon('ChevronRight')}</button>`).join('')}</div>
 ${ready() ? btn('letter', tx("k52fe0372e8b1"), 'Mail', 'solid') : btn('judge', tx("k2f6613b02e77"), 'ListChecks', 'solid')}
 ${rec.submitted ? `<p class="note" role="status">${tx("k9093862124b3")}　${evaluate(id(), rec.first).filter((x) => x.ok).length} / 4　·　${tx("k3599c2a6141a")}　${status.filter((x) => x.ok).length} / 4</p>` : ''}</section>
 <div class="stack panel pad" id="facts"><div class="row between"><h3>${field + 1} ／ ${lab(field)}</h3><span class="over">${c().for}</span></div>
 <div class="factOptions">${c()
   .fields[field].options.map((op, j) => btn('choose:' + j, op, '', '', chosen(rec.values[field] === j)))
   .join('')}</div>
 <div class="over">${tx("kf77cf6c32ee2")}</div>
 <div class="pinGrid">${[0, 1, 2, 3, 4].map((n) => evidence(field, n)).join('')}</div>
 <div class="actions between"><small id="soundTime">${tx("k55cf03ffe41b")}</small>${btn('stop', tx("k44d63313c333"), 'CircleStop', 'small')}</div>
 ${s.scaffold ? `<p class="note">${id() === 2 && field === 1 ? tx("kb0954812c73c") : tx("ka37395cf5957")}</p>` : ''}
 ${feedback(field)}
 <div class="actions between">${btn('sub', tx("k832e114f4d11"), 'FileText', 'small')}${btn('next', field === 3 ? tx("kb15d4af16a9b") : tx("kb1ce43c03c7c"), 'ArrowRight', 'tinted')}</div>
 ${subtitles ? `<div class="scriptBox">${[1, 2, 3, 4].map((n) => `<p><b>${mark(n)}</b> ${esc(lineAt(id(), n))}</p>`).join('')}</div>` : ''}</div></div>`
  )
}

function letter() {
  return (
    top() +
    `<div class="radioGrid"><div class="stack"><article class="memoSummary"><div class="over">${c().from}</div><h2>${c().name}</h2><p>${tx("k96784ce82bc9")} · ${c().for}</p>
 ${fields
   .map(
     (f, j) =>
       `<div class="messageLine"><div><span>${lab(j)}</span><b>${value(j)}</b></div><div class="actions">${r()
         .refs[j].map((n) => btn(n ? 'single:' + n : 'paper', mark(n), n ? 'Play' : 'FileText', 'small'))
         .join('')}</div></div>`,
   )
   .join('')}</article>
 ${!ready() ? btn('go', tx("ke7017d9cf0fe"), 'ArrowLeft', 'solid') : btn('explain', tx("k52dab9161cd9"), 'BookOpen')}</div>
 <section class="panel pad stack"><div class="actions between"><h2>${tx("kf2185a586f04")}</h2>${icon('MailCheck', 29)}</div><p class="note">${tx("k06421fbb33eb")}</p>
 ${r()
   .draft.map(
     (x, j) =>
       `<label class="field"><span>0${j + 1}　${s.scaffold ? ['When?', 'Where?', 'What to bring?'][j] : ''}</span><textarea class="sentence" data-part="${j}" rows="2" lang="en" maxlength="170">${esc(x)}</textarea></label>`,
   )
   .join('')}
 <div class="actions">${btn('txt', tx("kb965a6d316fb"), 'FileDown', 'solid')}${btn('copy', tx("k20f1b0212e0f"), 'Copy')}${btn('_export', tx("keaba5d8e4042"), 'Image')}</div>
 <p class="note">${tx("kae141235c4df")}</p>
 ${ready() ? btn('ics', tx("kfb857dc589ca"), 'CalendarDays', 'tinted') : ''}
 </section></div>`
  )
}
function assess() {
  const data = r()
  const missed = data.values.findIndex((v, j) => v === -1 || !data.refs[j].length)
  if (missed !== -1) {
    field = missed
    show('plan')
    $('#facts')?.scrollIntoView({ block: 'nearest' })
    toast(tx("k8e97de3c7004"))
    return
  }
  if (!data.first) data.first = { values: [...data.values], refs: data.refs.map((a) => [...a]) }
  data.submitted = true
  const wrong = checked().findIndex((x) => !x.ok)
  if (wrong !== -1) field = wrong
  show('plan', true)
  if (wrong >= 0) $('#facts')?.scrollIntoView({ block: 'nearest' })
  if (wrong < 0) toast(tx("k0c74e6a143c0"))
}
function replace(n) {
  modal(
    tx("kdad4aee0be23"),
    `<div class="stack"><div class="over">${mark(n)}</div><p lang="en">${esc(lineAt(id(), n))}</p><p class="note">${tx("kda29d0c343e2")}</p><input type="file" accept="audio/*" id="teacherClip"><span id="clipError" role="status"></span>${btn('revert:' + n, tx("k4f042fa06c85"), 'RotateCcw')}</div>`,
  )
  $('#teacherClip').onchange = async (e) => {
    const el = e.target
    try {
      const src = await chooseClip(el.files[0])
      if (!el.isConnected) {
        URL.revokeObjectURL(src)
        return
      }
      const key = id() + '-' + n
      if (replacements[key]) URL.revokeObjectURL(replacements[key])
      replacements[key] = src
      show()
    } catch {
      if ($('#clipError'))
        $('#clipError').textContent = tx("kae10a62d863b")
    }
  }
}
function action(a, n) {
  const x = +n
  if (a === 'sequence') {
    const first = !playing
    playOrPause()
    if (first && innerWidth <= 780 && $('.transport').getBoundingClientRect().top > innerHeight * 0.43) {
      $('.inboxTitle').scrollIntoView({
        block: 'start',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
    }
  }
  if (a === 'markClip') useCue()
  if (a === 'back3' && playing) jump(playing.audio.currentTime - 3)
  if (a === 'carry' && cue) {
    const list = r().refs[x]
    if (!list.includes(cue)) {
      list.push(cue)
      r().submitted = false
    }
    field = x
    show('plan', true)
    $('#facts')?.scrollIntoView({ block: 'nearest' })
  }
  if (a === 'single') playLines([x])
  if (a === 'memo') playLines([x * 2 + 1, x * 2 + 2])
  if (a === 'cue') {
    if (x === cue && playing) playOrPause()
    else playLines([x])
  }
  if (a === 'slow') {
    rate = rate === 1 ? 0.8 : 1
    if (playing?.audio) playing.audio.playbackRate = rate
    const btn = $('[data-act="slow"]')
    btn.setAttribute('aria-pressed', String(rate !== 1))
    btn.querySelector('span').textContent = rate === 1 ? '1×' : '0.8×'
  }
  if (a === 'stop') {
    noAudio()
    stateLabel(false)
    if ($('#seek')) {
      $('#seek').value = 0
      $('#seek').style.setProperty('--played', '0%')
      $('#seek').setAttribute('aria-valuetext', '0 s')
    }
    $$('.wave i').forEach((el) => el.classList.remove('heard'))
    $('#soundTime').textContent = tx("ka84a1a3baf37")
  }
  if (a === 'sub') {
    subtitles = !subtitles
    if ($('.console')) {
      $('[data-act="sub"]').setAttribute('aria-pressed', String(subtitles))
      for (const line of $$('.spoken')) line.hidden = !subtitles
    } else show()
  }
  if (a === 'assist') {
    s.scaffold = !s.scaffold
    subtitles = false
    show()
  }
  if (a === 'attach') {
    if (playing && !playing.paused) playOrPause()
    replace(x)
  }
  if (a === 'revert') {
    const key = id() + '-' + x
    if (replacements[key]) URL.revokeObjectURL(replacements[key])
    delete replacements[key]
    show()
  }
  if (a === 'paper') modal(tx("k15455d47fa87"), flyer())
  if (a === 'go') show('plan', true)
  if (a === 'field') {
    field = x
    show()
    $('#facts').scrollIntoView({ block: 'nearest' })
  }
  if (a === 'choose') {
    r().values[field] = x
    r().submitted = false
    show()
  }
  if (a === 'pin') {
    const list = r().refs[field],
      pos = list.indexOf(x)
    if (pos === -1) list.push(x)
    else list.splice(pos, 1)
    r().submitted = false
    show()
  }
  if (a === 'next') {
    if (field === 3) assess()
    else {
      field++
      show()
      $('#facts').scrollIntoView({ block: 'nearest' })
    }
  }
  if (a === 'judge') assess()
  if (a === 'letter') show('letter', true)
  if (a === 'explain' && ready())
    modal(
      tx("kf68ccb7c426d"),
      `<div class="stack">${c()
        .fields.map((f, j) => `<p><strong>${lab(j)} · ${value(j)}</strong><br>${f.why[+en()]}</p>`)
        .join(
          '',
        )}<hr><h3>${tx("k3e9c04a71aed")}</h3><p lang="en">${example(id()).join(' ')}</p></div>`,
    )
  if (a === 'ics' && ready())
    download(new Blob([ics(id())], { type: 'text/calendar;charset=utf-8' }), 'DD365-025-practice.ics')
  if (a === 'copy' || a === 'txt') {
    if (r().draft.some((x) => !x.trim())) {
      toast(tx("k3dcf929bfe11"))
      return
    }
    const value = r()
      .draft.map((x) => x.trim())
      .join(' ')
    if (a === 'txt') asText('DD365-025-reply', value)
    else copy(value)
  }
}
function mount() {
  cleanup(noAudio)
  listen($('#seek'), 'input', (e) => {
    if (playing?.audio) jump((playing.audio.duration * +e.target.value) / 1000)
  })
  listen($('#case'), 'change', (e) => {
    s.case = +e.target.value
    field = cue = 0
    subtitles = false
    show('desk', true)
  })
  $$('.sentence').forEach((el, j) => listen(el, 'input', () => (r().draft[j] = el.value)))
}
function output() {
  return poster({
    heading: c().name,
    tag: 'To ' + c().for + '   ·   ' + (ready() ? tx("k3bbbae3491f9") : tx("k9dc9e445bd8c")),
    color: '#5b38a1',
    back: '#f6f4ff',
    height: 245,
    art(g, w, h) {
      box(g, 0, 0, w, h, 12, '#221b44')
      for (let j = 0; j < 4; j++) {
        const [t, k] = c().clips[j],
          left = 33 + (j * w) / 4
        text(g, mark(j + 1), left, 45, 24, '#fff', 680)
        if (!replacements[id() + '-' + (j + 1)])
          waves[t][k].forEach((v, i) => {
            const h = Math.max(6, v * 1.47)
            box(g, left + i * 3.82, 144 - h / 2, 2.7, h, 1.2, j < 2 ? '#c6b5ff' : '#69e5c8')
          })
        else text(g, '*', left, 140, 36, 'white')
      }
    },
    rows: fields
      .map((_, j) => [lab(j), value(j) + '　／　' + (r().refs[j].map(mark).join(', ') || '—')])
      .concat([[tx("kc7a0bf9790bb"), r().draft.join(' ')]]),
    credit: tx("k8cbe6fa6b0b8"),
  })
}
function help() {
  return {
    intro: tx("kb8b549a81e2f"),
    steps: [
      [
        tx("kf340feaf6d51"),
        tx("k726c3e9b73cb"),
      ],
      [
        tx("kf3dc9c633629"),
        tx("k8827a063f176"),
      ],
      [
        tx("kd68803ff6953"),
        tx("kc30544deeaa0"),
      ],
    ],
    limit: tx("kfc669156eef6"),
    sources: [
      [
        '考評局｜2027 英國語文評核大綱',
        'https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/eng_lang/2027hkdse-e-elang.pdf#page=3',
      ],
      ['劍橋詞典｜bring forward', 'https://dictionary.cambridge.org/dictionary/english/bring-forward'],
    ],
    credit: tx("k38d626acc8cf"),
  }
}
function load(v) {
  s = v
  rate = 1
  field = cue = 0
  subtitles = false
  for (const u of Object.values(replacements)) URL.revokeObjectURL(u)
  replacements = {}
  return 'desk'
}
run({
  nextLesson,
  start: 'desk',
  icon: 'Headphones',
  tabs: () => [
    ['desk', tx("k27b1c87211e5"), 'AudioLines'],
    ['plan', tx("k08bd29beb6bd"), 'CalendarClock'],
    ['letter', tx("kc7a0bf9790bb"), 'Mail'],
  ],
  render: (k) => (k === 'desk' ? desk() : k === 'plan' ? calendar() : letter()),
  action,
  help,
  mount,
  output,
  save: () => s,
  validate: clean,
  load,
  reset: () => load(initial()),
})
