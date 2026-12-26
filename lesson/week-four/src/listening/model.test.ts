import { test, expect } from 'vitest'
// @ts-expect-error Editable JavaScript for this lesson.
import * as model from './model.js'
const { cases, initial, clean, example, ics, evaluate } = model
test('all four tasks have a supported three-line reply and a usable time', () => {
  for (let id = 0; id < 4; id++) {
    const r = initial().records[id],
      c = cases[id]
    for (let j = 0; j < 4; j++) {
      r.values[j] = c.fields[j].answer
      r.refs[j] = c.fields[j].proofs[0].slice()
    }
    expect(evaluate(id, r).every((x: { ok: boolean }) => x.ok)).toBe(true)
    expect(example(id)).toHaveLength(3)
    expect(ics(id)).toContain('BEGIN:VEVENT')
    r.refs[1] = []
    expect(evaluate(id, r)[1].ok).toBe(false)
  }
})
test('departure alone is insufficient evidence for meeting time', () => {
  const s = initial(),
    r = s.records[2]
  r.values[1] = 1
  r.refs[1] = [1]
  expect(evaluate(2, r)[1].ok).toBe(false)
  r.refs[1].push(2)
  expect(evaluate(2, r)[1].ok).toBe(true)
  r.refs[1].push(2)
  expect(clean(s)).toBeNull()
})
