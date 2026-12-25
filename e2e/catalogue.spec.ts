import { test, expect } from '@playwright/test'

test('a shopper can recover from a search with no results', async ({ page }) => {
  await page.goto('/')
  const search = page.getByRole('searchbox', { name: 'Search the catalogue' })
  await expect(page.getByRole('listitem')).toHaveCount(3)
  await search.fill('coffee')
  await expect(page.getByRole('status')).toHaveText('No products found.')
  await page.getByRole('button', { name: 'Clear search' }).click()
  await expect(search).toHaveValue('')
  await expect(page.getByRole('listitem')).toHaveCount(3)
})
