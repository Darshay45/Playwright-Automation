import { test, expect } from '@playwright/test'

test('TC11 - Add a product to the cart', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    let firstProduct = page.locator('[data-test="product-name"]').first()
    await expect(firstProduct).toBeVisible()
    let productName = (await firstProduct.textContent()).trim()
    await firstProduct.click()
    await expect(page).toHaveURL(/\/product\//)
    let addToCart = page.locator('[data-test="add-to-cart"]')
    await expect(addToCart).toBeVisible()
    await expect(addToCart).toBeEnabled()
    await addToCart.click()
    await expect(page.getByText(/product added|added to cart/i)).toBeVisible()
});

test('TC12 - Verify product in the cart', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    let firstProduct = page.locator('[data-test="product-name"]').first()
    let productName = (await firstProduct.textContent()).trim()
    await firstProduct.click()
    await page.locator('[data-test="add-to-cart"]').click()
    await page.locator('[data-test="nav-cart"]').click()
    await expect(page).toHaveURL(/\/checkout/)
    await expect(page.getByText(productName, { exact: true })).toBeVisible()
})

test('TC13 - Add two different products to the cart', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    let productNames = page.locator('[data-test="product-name"]')
    await expect(productNames.nth(0)).toBeVisible()
    await expect(productNames.nth(1)).toBeVisible()
    let firstName = (await productNames.nth(0).textContent()).trim()
    let secondName = (await productNames.nth(1).textContent()).trim()
    await productNames.nth(0).click()

    await page.locator('[data-test="add-to-cart"]').click()
    await page.goto('https://practicesoftwaretesting.com')
    let remainingProducts = page.locator('[data-test="product-name"]')
    await remainingProducts.nth(1).click()
    await page.locator('[data-test="add-to-cart"]').click()
    await page.locator('[data-test="nav-cart"]').click()
    await expect(page.getByText(firstName, { exact: true })).toBeVisible()
    await expect(page.getByText(secondName, { exact: true })).toBeVisible()
})

test('TC14 - Remove a product from the cart', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    let firstProduct = page.locator('[data-test="product-name"]').first()
    let productName = (await firstProduct.textContent()).trim()
    await firstProduct.click()
    await page.locator('[data-test="add-to-cart"]').click()
    await page.locator('[data-test="nav-cart"]').click()
    let cartRow = page.locator(`tr:has-text("${productName}")`).first()
    await expect(cartRow).toBeVisible()
    let removeButton = page.locator('.btn-danger, .fa-trash, [class*="delete"]').first()
    await expect(removeButton.first()).toBeVisible()
    await removeButton.click()
    await expect(cartRow).not.toBeVisible()
})

test('TC15 - Continue shopping from the cart', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com')
    await page.locator('[data-test="product-name"]').first().click()
    await page.locator('[data-test="add-to-cart"]').click()
    await page.locator('[data-test="nav-cart"]').click()
    await expect(page).toHaveURL(/\/checkout/)
    let continueShopping = page.getByRole('button', {
        name: /continue shopping/i
    })
    await expect(continueShopping).toBeVisible()
    await continueShopping.click()
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/')
    await expect(page.locator('[data-test="product-name"]').first()).toBeVisible()
})