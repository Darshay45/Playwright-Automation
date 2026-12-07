import { test, expect } from '@playwright/test'

test('TC01',async({page})=> {

    await page.goto('https://practicesoftwaretesting.com')
    await expect(page).toHaveURL(/practicesoftwaretesting\.com/)
    let searchBox = page.locator('[data-test="search-query"]')
    let searchButton = page.locator('[data-test="search-submit"]')
    await expect(searchBox).toBeVisible()
    await expect(searchButton).toBeVisible()
    await searchBox.fill('Pliers')
    await searchButton.click()
    let productNames = page.locator('[data-test="product-name"]')
    await expect(productNames.first()).toBeVisible()
    let names = await productNames.allTextContents()
    console.log('Search results:', names)
    console.log('TC01 passed')
})


// test('TC02', async ({ page }) => {

//     await page.goto('https://practicesoftwaretesting.com')
//     await page.locator('[data-test="search-query"]').fill('Combination Pliers')
//     await page.locator('[data-test="search-submit"]').click()
//     await expect(page.locator('[data-test="product-name"]').filter({ hasText: 'Combination Pliers' })).toBeVisible()
// })

// test('TC03 - Search using a partial product name', async ({ page }) => {

//     await page.goto('https://practicesoftwaretesting.com')
//     await page.locator('[data-test="search-query"]').fill('Pliers')
//     await page.locator('[data-test="search-submit"]').click()
//     await expect(page.locator('[data-test="product-name"]').first()).toBeVisible()
//     let productNames = await page.locator('[data-test="product-name"]').allTextContents()
//     console.log('Products found:', productNames)
//     expect(productNames.length).toBeGreaterThan(0)
//     expect(productNames.some(name =>
//             name.toLowerCase().includes('pliers')
//         )
//     ).toBeTruthy()
// })

// test('TC04 - Search for a nonexistent product', async ({ page }) => {

//     await page.goto('https://practicesoftwaretesting.com')
//     await page.locator('[data-test="search-query"]').fill('XYZNonExistingProduct123')
//     await page.locator('[data-test="search-submit"]').click()
//     await expect(page.locator('[data-test="product-name"]')).toHaveCount(0)
// })

// test('TC05 - Clear search and search for another product', async ({ page }) => {

//     await page.goto('https://practicesoftwaretesting.com')
//     await page.locator('[data-test="search-query"]').fill('Pliers')
//     await page.locator('[data-test="search-submit"]').click()
//     await expect(page.locator('[data-test="product-name"]').filter({ hasText: 'Pliers' }).first()).toBeVisible()
//     await page.locator('[data-test="search-query"]').fill('Hammer')
//     await page.locator('[data-test="search-submit"]').click()
//     await expect(page.locator('[data-test="product-name"]').filter({ hasText: 'Hammer' }).first()).toBeVisible()
//     let productNames = await page.locator('[data-test="product-name"]').allTextContents()
//     console.log('Updated search results:', productNames)
//     expect(productNames.some(name =>
//             name.toLowerCase().includes('hammer'))
//     ).toBeTruthy()
// })
