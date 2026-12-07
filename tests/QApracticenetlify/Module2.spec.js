import { test, expect } from '@playwright/test'

test('TC06',async({page})=> {

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('admin@admin.com')
    await page.locator('//input[@type="password"]').fill('admin123')
    await page.locator('//button[@type="submit"]').first().click()
    await page.waitForSelector('section.container, .shop-items')
    await expect(page.locator('.shop-items .shop-item-title').first()).toContainText('Essence Mascara Lash Princess')
    await expect(page.locator('.shop-items .shop-item-price').first()).toContainText('$9.99')
    await expect(page.locator('.shop-items .shop-item-title').nth(1)).toContainText('Eyeshadow Palette with Mirror')
    await expect(page.locator('.shop-items .shop-item-price').nth(1)).toContainText('$19.99')
    await expect(page.locator('.shop-items .shop-item-title').nth(2)).toContainText('Powder Canister')
    await expect(page.locator('.shop-items .shop-item-price').nth(2)).toContainText('$14.99')
    await expect(page.locator('.shop-items .shop-item-title').nth(3)).toContainText('Red Lipstick')
    await expect(page.locator('.shop-items .shop-item-price').nth(3)).toContainText('$12.99')
    console.log('TC06');
})

test('TC07',async({page})=>{

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('admin@admin.com')
    await page.locator('//input[@type="password"]').fill('admin123')
    await page.locator('//button[@type="submit"]').click()
    await page.getByRole('button', { name: /add to cart/i }).first().click()
    await expect(page.getByText(/Essence Mascara Lash Princess/i).first()).toBeVisible()
    console.log('TC07')
})

test('TC08',async({page})=>{

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('admin@admin.com')
    await page.locator('//input[@type="password"]').fill('admin123')
    await page.locator('//button[@type="submit"]').first().click()
    const calvinKlein = page.locator('.shop-item', { hasText: 'Calvin Klein CK One' })
    await calvinKlein.getByRole('button', { name: 'ADD TO CART' }).click()
    await page.locator('//button[@class="btn pagination-btn"][8]').click()
    const asusLaptop = page.locator('.shop-item', { hasText: 'Asus Zenbook Pro Dual Screen Laptop' })
    await asusLaptop.getByRole('button', { name: 'ADD TO CART' }).click()
    console.log('TC08')
})

test ('TC09',async({page})=>{

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('admin@admin.com')
    await page.locator('//input[@type="password"]').fill('admin123')
    await page.locator('//button[@type="submit"]').first().click()
    const calvinKlein = page.locator('.shop-item', { hasText: 'Calvin Klein CK One' })
    await calvinKlein.getByRole('button', { name: 'ADD TO CART' }).click()
    const asusLaptop = page.locator('.shop-item', { hasText: 'Red Nail Polish' })
    await asusLaptop.getByRole('button', { name: 'ADD TO CART' }).click()
    await page.waitForSelector('.cart-items, .cart-row')
    await expect(page.locator('.cart-items, tr, .cart-row').locator(':has-text("Calvin Klein CK One")').first()).toBeVisible()
    await expect(page.locator('.cart-items, tr, .cart-row').locator(':has-text("Red Nail Polish")').first()).toBeVisible()
    await expect(page.locator(':has-text("$58.98")').last()).toBeVisible()
})

test ('TC10',async({page})=>{

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('admin@admin.com')
    await page.locator('//input[@type="password"]').fill('admin123')
    await page.locator('//button[@type="submit"]').first().click()
    await page.locator('//button[@class="btn pagination-btn"][8]').click()
    const asusLaptop = page.locator('.shop-item', { hasText: 'Apple MacBook Pro 14 Inch Space Grey' })
    await asusLaptop.getByRole('button', { name: 'ADD TO CART' }).click()
    await page.waitForSelector('.cart-items, .cart-row')
    let productRow = page.locator('.cart-row:has-text("Apple MacBook Pro 14 Inch Space Grey")').first()
    await expect(productRow).toBeVisible()
    await productRow.locator('.btn-danger, button:has-text("Remove")').click()
    await expect(productRow).not.toBeVisible()
    console.log('TC010 passed')
})