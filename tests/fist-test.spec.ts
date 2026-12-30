import { expect, test } from '@playwright/test'

// Executa apenas uma vez antes de rodar a .spec
// test.beforeAll(async () => {
//     Criar dados uma vez
//     Preparar arquivos
//     Conectar a algum recurso
// })

test.beforeEach(async ({ page }, testInfo) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()

    // Sobrescreve o timeout padrao da spec inteira
    testInfo.setTimeout(testInfo.timeout + 3000)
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

test('Parent elements', async ({ page }) => {
    //DIFERENTES FORMAS DE USAR
    // await page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('button').click()
    await page.locator('nb-card').filter({hasText: 'Using the Grid'}).getByRole('button').click()

    // Usando o ".." eu volto um nivel para mapeamento pelo xPath
    await page.getByText('Using the Grid').locator('..').getByRole('button').click()
})

test('Reusing locators', async ({ page }) => {
    const basicFormSection = page.locator('nb-card', {hasText: 'basic form'})
    const emailInputField = basicFormSection.getByLabel('Email')

    await emailInputField.fill('test@test.com')
    await basicFormSection.getByLabel('Password').fill('playwright')
    await basicFormSection.locator('nb-checkbox').click()
    await basicFormSection.getByRole('button').click()

    await expect(emailInputField).toHaveValue('test@test.com')
})

test('Extract values', async ({ page }) => {
    // Essa é a forma de extrair um texto da pagina
    const basicFormSection = page.locator('nb-card', {hasText: 'basic form'})
    const submitButonText =  await basicFormSection.getByRole('button').textContent()
    console.log(submitButonText)
    // Assertion para validar o valor
    expect(submitButonText).toEqual('Submit')

    // Extrair varios valores da tela
    const allRadioButtonValues = await page.locator('nb-radio').allTextContents()
    console.log(allRadioButtonValues)
    // Assertion para validar se contem um valor no array
    expect(allRadioButtonValues).toContain('Option 1')

    // Captura um valor preenchido de um input (textbox)
    const emailField = basicFormSection.getByRole('textbox', {name: 'Email'})
    await emailField.fill('test@test.com')
    const emailFielValue = await emailField.inputValue()
    console.log(emailFielValue)

    // Captura o valor do placeholder do mapeamento 'emailField'
    const emailPlaceHolder = await emailField.getAttribute('placeholder')
    console.log(emailPlaceHolder)
})

test('Assertion', async ({ page }) => {
    // Seto o timeout do teste inteiro sobrescrevendo apenas nesse teste o timeout
    // test.setTimeout(12000)

    // Aumenta em 3x o tempo de timeout definido da config para esse teste
    // test.slow()


    const basicFormSectionButton = page.locator('nb-card', {hasText: 'basic form'}).getByRole('button')

    // Generic assertion (Aqui voce adiciona um valor na esquerda e compara com o da direita)
    const value= 5
    expect(value).toEqual(5)

    const submitButonText =  await basicFormSectionButton.textContent()
    expect(submitButonText).toEqual('Submit')

    // Locator assertion (Aqui voce precisa adicionar um locator na esquerda)
    await expect(basicFormSectionButton).toHaveText('Submit')

    // Soft assertion (Aqui se falhar voce pode continuar o teste )
    await expect.soft(basicFormSectionButton).toHaveText('Submit')

    // Posso definir o timeout direto no campo click() e ele vai sobrescrever o timeout padrao do config.ts
    await basicFormSectionButton.click({timeout: 4000})
})

test('Generated test', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('test@test.com')
    // Se quiser continuar um teste daqui posso utilizar a 'tool' (extensão) "Record at cursor"

    // Posso utilizar também a 'tool' (extensão) "Record new" para criar um novo test case
})