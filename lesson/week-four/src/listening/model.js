export const voices = [
  [
    "Hi, it's May from the drama club. We've brought the rehearsal forward to Thursday.",
    'Please meet in the school hall at four, and bring a pencil.',
    'The library tour is going ahead on Tuesday after all.',
    'Only the helpers need to arrive at two. Visitors should come at half past two.',
    'A quick update on the harbour walk. Our coach will leave at nine.',
    'Meet at the main gate fifteen minutes before we leave.',
    "One last thing about Friday's debate. The science room is free again.",
    'Ignore the message about the hall. Please bring your notes on paper.',
  ],
  [
    "It's Ben here. Thursday is right, but the hall is being painted.",
    "Come to the music room instead. The time is still four o'clock.",
    "Hi, it's Ben at the library. We may need to move the tour to Wednesday.",
    'Everyone should meet by the reading desk. Please bring your library card.',
    'This is Ben. The main gate is closed, so meet at the side gate.',
    "The coach still leaves at nine. There's no change to the meeting time.",
    "Friday's debate will start at a quarter past three, instead of three.",
    "We're moving to the hall. You can read your notes on a phone.",
  ],
]
export const fields = [
  ['星期', 'Day'],
  ['集合時間', 'Meet at'],
  ['地點', 'Location'],
  ['物品', 'Bring'],
]
const f = (options, answer, proofs, zh, en) => ({ options, answer, proofs, why: [zh, en] })
// 0 is the printed flyer. 1–4 are ordered audio markers, not confidence scores.
export const cases = [
  {
    name: 'Drama rehearsal',
    zh: '話劇綵排',
    for: 'Cast members',
    from: 'Drama Club',
    poster: ['Friday 29 January', '4:00 pm', 'School hall', 'Pencil'],
    clips: [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ],
    stamps: ['09:14', '12:27'],
    dates: [28, 29, 30],
    date: 28,
    hh: 16,
    mm: 0,
    fields: [
      f(
        ['Thursday', 'Friday', 'Saturday'],
        0,
        [[1], [3], [1, 3]],
        '「brought forward」指提前。第二段再次確認星期四。',
        'Brought forward means earlier. The later message confirms Thursday.',
      ),
      f(
        ['3:30 pm', '4:30 pm', '4:00 pm'],
        2,
        [[4], [2], [0], [2, 4], [0, 4]],
        '地點改變，四時不變。',
        'The venue changes but four remains valid.',
      ),
      f(
        ['School hall', 'Music room', 'Library'],
        1,
        [[4]],
        '禮堂正在髹油。第四句指明改用音樂室。',
        'The hall is being painted. The final cue names the music room.',
      ),
      f(
        ['Script', 'Pencil', 'Paint'],
        1,
        [[2], [0], [0, 2]],
        '鉛筆的要求未有撤銷。',
        'The instruction to bring a pencil stands.',
      ),
    ],
    reply: [
      'Our rehearsal has moved to Thursday at 4 pm.',
      'Please meet in the music room instead of the hall.',
      'Remember to bring a pencil.',
    ],
  },
  {
    name: 'Library tour',
    zh: '圖書館導賞',
    for: 'Visitors (not helpers)',
    from: 'Library team',
    poster: ['Tuesday 26 January', '2:00 pm', 'Reading desk', 'Library card'],
    clips: [
      [1, 2],
      [1, 3],
      [0, 2],
      [0, 3],
    ],
    stamps: ['11:32', '14:08'],
    dates: [25, 26, 27],
    date: 26,
    hh: 14,
    mm: 30,
    fields: [
      f(
        ['Monday', 'Tuesday', 'Wednesday'],
        1,
        [[3], [0, 3]],
        '較早的 Wednesday 只是建議。後來的 after all 確認星期二。',
        'Wednesday was tentative. The later confirmation says Tuesday after all.',
      ),
      f(
        ['2:30 pm', '2:00 pm', '3:00 pm'],
        0,
        [[4]],
        'two 是工作人員的時間。參觀者應於 half past two 到達。',
        'Two is for helpers. Visitors arrive at half past two.',
      ),
      f(
        ['Front gate', 'Bookshop', 'Reading desk'],
        2,
        [[0], [2], [0, 2]],
        '告示和留言均指向閱覽櫃台。',
        'The flyer and the message both identify the reading desk.',
      ),
      f(
        ['Library card', 'Pen', 'Headphones'],
        0,
        [[2], [0], [0, 2]],
        '借書證要求沒有更改。',
        'The library card is still required.',
      ),
    ],
    reply: [
      'The tour is going ahead on Tuesday.',
      'Visitors should meet at the reading desk at 2:30 pm.',
      'Please bring your library card.',
    ],
  },
  {
    name: 'Harbour walk',
    zh: '海濱考察',
    for: 'All participants',
    from: 'Geography Society',
    poster: ['Wednesday 27 January', '8:30 am', 'Main gate', 'Water bottle'],
    clips: [
      [0, 4],
      [0, 5],
      [1, 4],
      [1, 5],
    ],
    stamps: ['08:52', '13:06'],
    dates: [25, 26, 27],
    date: 27,
    hh: 8,
    mm: 45,
    fields: [
      f(
        ['Monday', 'Tuesday', 'Wednesday'],
        2,
        [[0]],
        '兩次更新都沒有更改日期。',
        'Neither update changes the day printed on the flyer.',
      ),
      f(
        ['9:00 am', '8:45 am', '8:30 am'],
        1,
        [
          [1, 2],
          [2, 4],
          [1, 2, 4],
        ],
        '九時是開車時間。必須同時引用「出發前十五分鐘」和開車時間。',
        'Nine is departure. Cite both the coach time and the fifteen-minute lead.',
      ),
      f(
        ['Side gate', 'Main gate', 'Pier'],
        0,
        [[3]],
        '正門關閉，因此改在側門集合。',
        'The main gate has closed. Use the side gate.',
      ),
      f(
        ['Binoculars', 'Map', 'Water bottle'],
        2,
        [[0]],
        '只有單張列明須帶水樽。',
        'Only the original flyer specifies a water bottle.',
      ),
    ],
    reply: [
      'Our harbour walk is on Wednesday.',
      'Meet at the side gate at 8:45 am, fifteen minutes before departure.',
      'Please bring a water bottle.',
    ],
  },
  {
    name: 'Friday debate',
    zh: '校際辯論',
    for: 'Debaters',
    from: 'Debating Society',
    poster: ['Friday 29 January', '3:00 pm', 'Science room', 'Paper notes'],
    clips: [
      [1, 6],
      [1, 7],
      [0, 6],
      [0, 7],
    ],
    stamps: ['10:05', '15:40'],
    dates: [27, 28, 29],
    date: 29,
    hh: 15,
    mm: 15,
    fields: [
      f(
        ['Wednesday', 'Thursday', 'Friday'],
        2,
        [[0], [1], [3], [0, 1], [1, 3], [0, 3], [0, 1, 3]],
        '兩次留言均提及星期五。',
        'Both messages refer to Friday.',
      ),
      f(
        ['3:15 pm', '3:00 pm', '3:45 pm'],
        0,
        [[1]],
        '較後留言取消更換地點的安排，沒有取消新的時間。',
        'The venue is restored. The revised time still stands.',
      ),
      f(
        ['Hall', 'Science room', 'Music room'],
        1,
        [[3], [3, 4], [0, 4], [0, 3], [0, 3, 4]],
        '較後留言說原場地重新可用，並撤回禮堂的安排。',
        'The last message restores the science room and withdraws the hall.',
      ),
      f(
        ['Phone', 'Tablet', 'Paper notes'],
        2,
        [[4], [0, 4]],
        '較後的要求是紙本筆記，不能只依賴電話上的筆記。',
        'The last instruction specifies notes on paper.',
      ),
    ],
    reply: [
      'The debate is on Friday at 3:15 pm.',
      'We are back in the science room.',
      'Please bring your notes on paper.',
    ],
  },
]
export function initial() {
  return {
    case: 0,
    scaffold: true,
    records: cases.map(() => ({
      values: [-1, -1, -1, -1],
      refs: [[], [], [], []],
      draft: ['', '', ''],
      first: null,
      submitted: false,
    })),
  }
}
export function evaluate(id, r) {
  return cases[id].fields.map((f, i) => {
    const value = r.values[i] === f.answer
    const cite = f.proofs.some((p) => p.length === r.refs[i].length && p.every((n) => r.refs[i].includes(n)))
    return { value, cite, ok: value && cite }
  })
}
export function example(id) {
  return [...cases[id].reply]
}
export function marker(id, n) {
  if (n === 0) return 'Flyer'
  const k = n <= 2 ? 0 : 1
  return (
    (k ? 'B' : 'A') +
    (n % 2 === 0 ? '2' : '1') +
    ' · 0:0' +
    (n % 2 === 1 ? 0 : Math.floor(lengths[cases[id].clips[n - 2].join('')]))
  )
}
export const lengths = {
  '00': 6.58,
  '01': 6.48,
  '02': 5.63,
  '03': 6.51,
  '04': 5.4,
  '05': 4.39,
  '06': 6.49,
  '07': 6.23,
  10: 6.54,
  11: 6.3,
  12: 6.2,
  13: 6.41,
  14: 5.98,
  15: 6.32,
  16: 6.32,
  17: 6.39,
}
export function lineAt(id, n) {
  const [speaker, k] = cases[id].clips[n - 1]
  return voices[speaker][k]
}
export function ics(id) {
  const c = cases[id],
    dt = new Date(Date.UTC(2027, 0, c.date, c.hh - 8, c.mm))
  const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const venue = c.fields[2].options[c.fields[2].answer]
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DD365//Classroom 025//EN',
    'BEGIN:VEVENT',
    'UID:lesson-025-' + id + '@dd365.invalid',
    'DTSTAMP:' + stamp(new Date()),
    'DTSTART:' + stamp(dt),
    'SUMMARY:[Practice] ' + c.name,
    'LOCATION:' + venue,
    'DESCRIPTION:Classroom example only. Bring ' + c.fields[3].options[c.fields[3].answer] + '.',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}
export function clean(s) {
  const four = (a, fn) => Array.isArray(a) && a.length === 4 && a.every(fn)
  const allowed = (v) => Number.isInteger(v) && v >= -1 && v <= 2
  const valid = (r) =>
    r &&
    four(r.values, allowed) &&
    four(
      r.refs,
      (list) =>
        Array.isArray(list) &&
        list.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) &&
        list.length === new Set(list).size,
    )
  if (
    !s ||
    ![0, 1, 2, 3].includes(s.case) ||
    typeof s.scaffold !== 'boolean' ||
    !four(
      s.records,
      (r) =>
        valid(r) &&
        typeof r.submitted === 'boolean' &&
        (r.first === null || valid(r.first)) &&
        (!r.submitted || !!r.first) &&
        Array.isArray(r.draft) &&
        r.draft.length === 3 &&
        r.draft.every((x) => typeof x === 'string' && x.length <= 170),
    )
  )
    return null
  const clone = (r) => ({ values: r.values.slice(), refs: r.refs.map((a) => a.slice()) })
  return {
    case: s.case,
    scaffold: s.scaffold,
    records: s.records.map((r) => ({
      ...clone(r),
      submitted: r.submitted,
      draft: r.draft.slice(),
      first: r.first && clone(r.first),
    })),
  }
}

// A second, unsolved activity for the same classroom. No student data in its URL.
export function nextLesson() {
  return { ...initial(), case: 2, scaffold: false }
}
