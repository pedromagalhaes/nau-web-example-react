import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { it, expect, vi, afterEach } from 'vitest'
import App from '../App'

afterEach(() => vi.unstubAllGlobals())

function render(query: string) {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const page = document.createElement('div')
  const root = createRoot(page)
  act(() => root.render(<App />))
  const input = page.querySelector('input')!
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, query)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  return { page, input, unmount: () => act(() => root.unmount()) }
}

it('filters by a trimmed case-insensitive name', () => {
  const { page, unmount } = render(' INK ')
  expect(Array.from(page.querySelectorAll('li'), (row) => row.textContent)).toEqual(['Ink pen'])
  unmount()
})

it('restores all products after an empty search', () => {
  const { page, input, unmount } = render('coffee')
  expect(page.querySelector('[role=status]')?.textContent).toBe('No products found.')
  act(() => page.querySelector('button')!.click())
  expect(input.value).toBe('')
  expect(page.querySelectorAll('li')).toHaveLength(3)
  expect(page.querySelector('[role=status]')).toBeNull()
  expect(page.querySelector('button')).toBeNull()
  unmount()
})
