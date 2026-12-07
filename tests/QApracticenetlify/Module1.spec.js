import { test, expect } from '@playwright/test'

test('TC01',async({page})=> {

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    let email = page.getByPlaceholder(/enter email/i)
    let password = page.getByPlaceholder(/enter password/i)
    let submitButton = page.getByRole('button', {name: 'Submit', exact: true})
    await expect(email).toBeVisible()
    await expect(password).toBeVisible()
    await expect(submitButton).toBeVisible()
    await expect(email).toBeEditable()
    await expect(password).toBeEditable()
    console.log('TC01 passed')
})

test('TC02',async({page})=> {

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('admin@admin.com')
    await page.locator('//input[@type="password"]').fill('admin123')
    await page.locator('//button[@type="submit"]').first().click()
    await page.getByRole('button', {name: 'Submit', exact: true}).click()
    await expect(page.locator('body')).toBeVisible()
    console.log('TC02: Valid credentials submitted.')
})

test('TC03',async({page})=> {

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('')
    await page.locator('//input[@type="password"]').fill('')
    await page.getByRole('button', {
        name: 'Submit',
        exact: true
    }).click()
    let emailValid = await email.evaluate(element =>
        element.checkValidity()
    )
    let passwordValid = await password.evaluate(element =>
        element.checkValidity()
    )
    expect(emailValid).toBeTruthy()
    expect(passwordValid).toBeTruthy()
    console.log('TC03 passed')
})

test('TC04',async({page})=> {

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('invalid-email')
    await page.locator('//input[@type="password"]').fill('admin123')
    let emailType = await email.getAttribute('type')
    expect(emailType).toBe('email')
    let emailValid = await email.evaluate(element =>
        element.checkValidity()
    )
    expect(emailValid).toBeFalsy()
    console.log('TC04 passed')
})

test('TC05',async({page})=> {

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
    await page.locator('//input[@type="email"]').fill('admin@admin.com')
    await page.locator('//input[@type="password"]').fill('admin123')
    await page.locator('//button[@type="submit"]').first().click()
    await page.getByRole('button', {name: 'Submit', exact: true }).click()
    await expect(page.locator('body')).toBeVisible()
    console.log('TC05 passed')
})