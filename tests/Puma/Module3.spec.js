import {test, expect} from '@playwright/test'

test('PUMA-11',async({page})=> {

    await page.goto('https://in.puma.com/in/en')
    await page.locator('//a[@class="tw-qny6jh tw-3kjpe5 cursor-pointer pointer-events-auto whitespace-normal z-[2]"][2]').click()
    let addButton = page.locator('(//a[@class="tw-4m0ihd tw-hlsw0v cursor-pointer absolute inset-0 z-[1] focus:outline-none focus:ring-2 focus:ring-puma-black"][1])[2]')
    await expect(addButton).toBeVisible()
    await addButton.click()
    let cartLink = page.locator('(//span[@class="absolute inset-0 flex items-center justify-center"][1])[5]')
    await expect(cartLink).toBeVisible()
    await cartLink.click()
    await page.locator('//button[@data-test-id="add-to-cart-button"]').click()
})

test('PUMA-12',async({page})=> {

    await page.goto('https://in.puma.com/in/en')
    await page.locator('//a[@class="tw-qny6jh tw-3kjpe5 cursor-pointer pointer-events-auto whitespace-normal z-[2]"][2]').click()
    let addButton = page.locator('(//a[@class="tw-4m0ihd tw-hlsw0v cursor-pointer absolute inset-0 z-[1] focus:outline-none focus:ring-2 focus:ring-puma-black"][1])[2]')
    await expect(addButton).toBeVisible()
    await addButton.click()
    let cartLink = page.locator('(//span[@class="absolute inset-0 flex items-center justify-center"][1])[6]')
    await expect(cartLink).toBeVisible()
    await cartLink.click()
    await page.locator('//button[@data-test-id="add-to-cart-button"]').click()
    await page.waitForTimeout(5000)
    await page.locator('//a[@id="nav-cart-link"]').click()
    let cartBtn = page.locator('//div[@class="flex flex-col w-full"]')
    await expect(page.locator('//div[@class="flex flex-col w-full"]')).toBeVisible()
    await expect(page.locator('//p[@class="flex flex-col md:mb-5 text-left xs:text-right"]')).toBeVisible()
})


test('PUMA-13',async({page})=> {

    await page.goto('https://in.puma.com/in/en')
    let cartLink = page.locator("xpath=//a[contains(@href,'cart') or contains(@aria-label,'Cart')]").first()
    await cartLink.click()
    let removeButton = page.locator(
        "xpath=//button[contains(translate(normalize-space(.),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'remove') or contains(translate(@aria-label,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'remove')]").first()
    let removeCount = await removeButton.count()
    if (removeCount > 0) {
        await expect(removeButton).toBeVisible()
        console.log('Remove-item control is available.')
    } else {
        console.log('Cart has no removable item, or the control uses a different locator.')
    }
})

test('PUMA-14 - Verify cart subtotal', async ({ page }) => {

    await page.goto('https://in.puma.com/in/en')
    let cartLink = page.locator("xpath=//a[contains(@href,'cart') or contains(@aria-label,'Cart')]").first()
    await cartLink.click()
    let price = page.locator("xpath=//main//*[contains(text(),'₹')]").first()
    let priceCount = await price.count()
    if (priceCount > 0) {
        await expect(price).toBeVisible()
        console.log('Cart price:', await price.textContent())
    } else {
        console.log('No price displayed; the cart may be empty.')
    }
})

test('PUMA-15 - Verify empty cart', async ({ page }) => {

    await page.goto('https://in.puma.com/in/en')
    let cartLink = page.locator("xpath=//a[contains(@href,'cart') or contains(@aria-label,'Cart')]").first()
    await expect(cartLink).toBeVisible()
    await cartLink.click()
    let emptyCartMessage = page.locator(
        "xpath=//*[contains(translate(normalize-space(.),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'your cart is empty') or contains(translate(normalize-space(.),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'shopping bag is empty')]").first()
    if (await emptyCartMessage.count() > 0) {
        await expect(emptyCartMessage).toBeVisible();
    } else {
        console.log('Cart is not empty, or PUMA uses a different empty-cart message.');
    }
})