import { test, expect } from '@playwright/test'

test('TC06 - Open a product from the catalogue', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    let firstProduct = page.locator('[data-test="product-name"]').first()
    await expect(firstProduct).toBeVisible()
    let productName = (await firstProduct.textContent()).trim()
    await firstProduct.click()
    await expect(page).toHaveURL(/\/product\//)
    await expect(page.locator('[data-test="product-name"]')).toContainText(productName)
})

test('TC07 - Verify product name and price', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    await page.locator('[data-test="product-name"]').first().click()
    let productName = page.locator('[data-test="product-name"]')
    let productPrice = page.locator('[data-test="unit-price"]')
    await expect(productName).toBeVisible()
    await expect(productPrice).toBeVisible()
    let name = await productName.textContent()
    let price = await productPrice.textContent()
    expect(name.trim().length).toBeGreaterThan(0)
    expect(price.trim().length).toBeGreaterThan(0)
    console.log('Product name:', name.trim())
    console.log('Product price:', price.trim())
})

test('TC08 - Verify product description', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    await page.locator('[data-test="product-name"]').first().click()
    let description = page.locator('[data-test="product-description"]')
    await expect(description).toBeVisible()
    let details = await description.textContent()
    expect(details.trim().length).toBeGreaterThan(0)
    console.log('Product description:', details.trim())
})

test('TC09 - Verify product image', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    await page.locator('[data-test="product-name"]').first().click()
    let productImage = page.locator('.img-fluid').first()
    await expect(productImage).toBeVisible()
    await expect(productImage).toHaveJSProperty('complete', true)
    let imageLoaded = await productImage.evaluate(image =>
        image.naturalWidth > 0)
    expect(imageLoaded).toBeTruthy()
})

test('TC10 - Return to the product catalogue', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    await page.locator('[data-test="product-name"]').first().click()
    await expect(page).toHaveURL(/\/product\//)
    await page.goBack()
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/')
    await expect(page.locator('[data-test="product-name"]').first()).toBeVisible()
    await expect(page.locator('[data-test="search-query"]')).toBeVisible()
})