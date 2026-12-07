import {test, expect} from '@playwright/test'

test('PUMA-06',async({page})=> {

    await page.goto('https://in.puma.com/in/en/mens')
    let product = page.locator('(//a[@class="tw-4m0ihd tw-hlsw0v cursor-pointer absolute inset-0 z-[1] focus:outline-none focus:ring-2 focus:ring-puma-black"][1])[1]')
    await expect(product).toBeVisible()
    let productName = await product.locator('(//div[@class="flex flex-col w-full"][1])[1]').textContent()
    await product.click()
    await expect(page.locator('//h1[@id="pdp-product-title"]')).toBeVisible()
    await expect(page).not.toHaveURL(/\/mens\/?$/)
    console.log('Selected product:', productName)
})

test('PUMA-07 - Verify product name and price', async ({ page }) => {

    await page.goto('https://in.puma.com/in/en/mens')
    await page.locator('(//a[@class="tw-4m0ihd tw-hlsw0v cursor-pointer absolute inset-0 z-[1] focus:outline-none focus:ring-2 focus:ring-puma-black"][1])[1]').click()
    let productName = page.locator('//h1')
    let productPrice = page.locator('//div[@class="tw-1oyi8ft tw-1igwn51 tw-8r84jb tw-l8cie8 w-auto"]')
    await expect(productName).toBeVisible()
    await expect(productPrice).toBeVisible()
    console.log('Product:', await productName.textContent())
    console.log('Price:', await productPrice.textContent())
})

test('PUMA-08',async({page})=> {

    await page.goto('https://in.puma.com/in/en/mens')
    await page.locator('(//a[@class="tw-4m0ihd tw-hlsw0v cursor-pointer absolute inset-0 z-[1] focus:outline-none focus:ring-2 focus:ring-puma-black"][1])[1]').click()
    await page.locator("xpath=(//a[.//h3])[1]").click()
    let productImages = page.locator('xpath=//main//img')
    await expect(productImages.first()).toBeVisible()
    let imageCount = await productImages.count()
    expect(imageCount).toBeGreaterThan(0)
    console.log('Product images found:', imageCount)
})

test('PUMA-09',async({page})=> {

    await page.goto('https://in.puma.com/in/en/mens')
    await page.locator('(//a[@class="tw-4m0ihd tw-hlsw0v cursor-pointer absolute inset-0 z-[1] focus:outline-none focus:ring-2 focus:ring-puma-black"][1])[1]').click()
    await page.locator("xpath=(//a[.//h3])[1]").click()
    let productName = page.locator('xpath=//h1')
    await expect(productName).toBeVisible()
    let productDetails = page.locator("xpath=//*[contains(translate(normalize-space(.),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'product details')]").first()
    if (await productDetails.count() > 0) {
        await productDetails.scrollIntoViewIfNeeded()
        await expect(productDetails).toBeVisible()
    } else {
        console.log('Product Details section not found on this product.')
    }
})

test('PUMA-10',async({page})=> {

    await page.goto('https://in.puma.com/in/en/mens')
    let firstProduct = page.locator('(//a[@class="tw-4m0ihd tw-hlsw0v cursor-pointer absolute inset-0 z-[1] focus:outline-none focus:ring-2 focus:ring-puma-black"][1])[2]')
    await expect(firstProduct).toBeVisible()
    await firstProduct.click()
    await expect(page.locator('xpath=//h1')).toBeVisible()
    await page.goBack()
    await expect(page).toHaveURL(/\/mens\/?$/)
    await expect(page.locator('(//a[@class="tw-4m0ihd tw-hlsw0v cursor-pointer absolute inset-0 z-[1] focus:outline-none focus:ring-2 focus:ring-puma-black"][1])[2]')).toBeVisible()
})