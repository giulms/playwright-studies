import { test } from '@playwright/test'

// Executa apenas uma vez antes de rodar a .spec
// test.beforeAll(async () => {
//     Criar dados uma vez
//     Preparar arquivos
//     Conectar a algum recurso
// })

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test.fixme('Locator Syntax Rules', async ({ page }) => {
    // find by Tag
    page.locator('input')

    // find by ID
    page.locator('#inputEmail1')

    //find by class value
    page.locator('.shape-rectangle')

    //find by any attribute
    page.locator('[placeholder="Email"]')

    //find by full class value
    page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

    //find by several selectors
    page.locator('input[placeholder="Email"][nbinput]')

    //find by Xpath (NOT RECOMMENDED)
    page.locator('//*[@id="inputEmail1"]')

    //find by partial text match
    page.locator(':text("Using")')

    //find by exact text match
    page.locator(':text-is("Using the Grid")')
})

// Usar esses locators de preferencia
test('Main locators', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign in' }).first().click()
    await page.getByRole('textbox', { name: 'Email' }).first().fill('test@test.com')

    await page.getByLabel('Email').first().fill('test@test.com2')

    await page.getByPlaceholder('Jane Doe').fill('Giu Muniz')

    await page.getByText('Submit').first().click()

    await page.getByTestId('inputEmail1').fill('dataTestId@gmail.com')

    await page.getByTitle('IoT Dashboard').click()
})

// Posso usar essas duas formas para mapear um elemento pelo acenstral, mas a não comentada eu acho melhor
test('Child elements', async ({ page }) => {
    // await page.locator('nb-card').locator('nb-radio-group').locator(':text-is("Option 1")').click()
    await page.locator('nb-card nb-radio-group :text-is("Option 2")').click()

    // Posso também misturar os mapeamentos
    await page.locator('nb-card').getByRole('button', { name: 'Sign in' }).first().click()


    // ABORDAGEM RECOMANDADA APENAS EM ULTIMO CASO
    // Posso buscar pelo index utilizando "nth". Nesse caso o botao de index (numero) 3 do campo 'nb-card'
    await page.locator('nb-card').nth(3).getByRole('button').click()
})