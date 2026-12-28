import { test } from '@playwright/test'

// Executa apenas uma vez antes de rodar a .spec
// test.beforeAll(async () => {
//     Criar dados uma vez
//     Preparar arquivos
//     Conectar a algum recurso
// })

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})

//Consegue separar os testes em suites
test.describe('suite 1', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText('Forms').click()
    })


    test('Go to Form Layouts', async ({ page }) => {
        await page.getByText('Form Layouts').click()
    })

    test('Go to Datepicker', async ({ page }) => {
        await page.getByText('Datepicker').click()
    })

})

// Posso usar o ".skip" para pular ou também o ".fixme" para avisar que está quebrado
test.describe.skip('suite 2', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText('Charts').click()
    })


    test('this is a first test', async ({ page }) => {
        await page.getByText('Form Layouts').click()
    })

    test('this is a first test to datepicker', async ({ page }) => {
        await page.getByText('Datepicker').click()
    })

})