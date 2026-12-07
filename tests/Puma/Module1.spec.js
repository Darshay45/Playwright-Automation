import {expect, test} from'@playwright/test'

test('search for product',async({page})=>{
    await page.goto('https://in.puma.com/in/en')
    await page.locator('//button[@data-test-id="search-button-nav"]').click()
    await page.locator('//input[@type="search"]').fill('Puma club kayzer sneakers')
    await page.locator('//button[@type="submit"]').click()
    await expect(page).toHaveURL('https://in.puma.com/in/en/search?q=Puma%20club%20kayzer%20sneakers')
    await page.locator('(//a[@data-test-id="product-list-item-link"])[1]').click()
    await page.locator('(//span[@class="absolute inset-0 flex items-center justify-center"])[3]').click()
    await page.locator('//button[@data-test-id="add-to-cart-button"]').click()
})

test('add two product',async({page})=>{
    await page.goto('https://in.puma.com/in/en')
    await page.locator('//button[@data-test-id="search-button-nav"]').click()
    await page.locator('//input[@type="search"]').fill('Puma club kayzer sneakers')
    await page.locator('//button[@type="submit"]').click()
    await expect(page).toHaveURL('https://in.puma.com/in/en/search?q=Puma%20club%20kayzer%20sneakers')
    await page.locator('(//a[@data-test-id="product-list-item-link"])[1]').click()
    await page.locator('(//span[@class="absolute inset-0 flex items-center justify-center"])[3]').click()
    await page.locator('//button[@data-test-id="add-to-cart-button"]').click()
})

test('TC01',async({page})=> {

    await page.goto('https://in.puma.com/in/en/mens/mens-shoes')
    await expect(page.locator('h1', {hasText:/shoes for men/i })).toBeVisible()
    await expect(page).toHaveURL(/mens-shoes/)
})

test('TC02',async({page})=> {

    await page.goto('https://in.puma.com/in/en/mens/mens-shoes')
    await page.locator('li[data-product-id="406004_02"]').click()
    let a = await page.locator('//h1[@id="pdp-product-title"]').allTextContents()
    console.log('Search results:', a)
})

test('TC03',async({page})=> { 

    await page.goto('https://in.puma.com/in/en/mens/mens-shoes')
    await expect(page.locator('//ul[@id="product-list-items"]/li[1]/div/div[3]/div[2]')).toBeVisible()
})

test('TC04',async({page})=> {

    await page.goto('https://in.puma.com/in/en/mens/mens-shoes')
    await page.locator('//button[@data-test-id="open-filters-btn"]').click()
    let category = page.locator('//h3[@id="heading-product_division_ind"]')
    await expect(category).toBeVisible()
    await category.click()
    let size = page.locator('//h3[@id="heading-size_ind"]')
    await expect(size).toBeVisible()
    await size.click()
    await expect(size).toBeVisible()
})

test('TC05',async({page})=> {

    await page.goto('https://in.puma.com/in/en/mens/mens-shoes')
    await expect(page.locator('//select[@id="product-list-sort-select"]')).toBeVisible()
})