import { expect, it } from 'vite-plus/test'

import { fn } from '../src/index.js'

it('fn', () => {
  expect(fn()).toBe('Hello, Vite+!')
})
