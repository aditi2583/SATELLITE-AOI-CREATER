import { test, expect } from '@playwright/test'

test.describe('Satellite AOI Creator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173')
  })

  test('should load the application', async ({ page }) => {
    const title = page.locator('text=Satellite AOI Creator')
    await expect(title).toBeVisible()
  })

  test('should display welcome message', async ({ page }) => {
    const welcome = page.locator('text=Welcome')
    await expect(welcome).toBeVisible()
  })

  test('should increment counter on button click', async ({ page }) => {
    const button = page.locator('button')

    // Initial state
    await expect(button).toContainText('Click me: 0')

    // Click button
    await button.click()
    await expect(button).toContainText('Click me: 1')

    // Click again
    await button.click()
    await expect(button).toContainText('Click me: 2')
  })
})
