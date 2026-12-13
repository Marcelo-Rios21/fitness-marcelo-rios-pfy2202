import {
  beforeAll,
  beforeEach,
  afterEach,
  afterAll,
} from '@jest/globals'
import '@testing-library/jest-dom'
import { server } from '../mocks/server.js'

beforeAll(() => {
  server.listen({
    onUnhandledRequest: 'error',
  })
})

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  server.resetHandlers()
  localStorage.clear()
})

afterAll(() => {
  server.close()
})
