import {test as Setup , expect} from '@playwright/test'
import { STORAGE_STATE } from '../playwright.config';   

// Constants
const App_URL= 'https://automationexercise.com/';
const Username= 'Viji26';
const Email= 'viji26@test.com';
const Password= 'Playwright321';

// Setup File for storage state
Setup('Login to the Application',async({page})=>   {
    await page.goto(App_URL);
    await page.getByRole('link', { name: ' Signup / Login' }).click();
    await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill(Email);
    await page.getByRole('textbox', { name: 'Password' }).fill(Password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Logged in as '+Username)).toBeVisible();
    await expect(page.locator('#header')).toContainText('Logged in as '+Username);
    await expect(page).toHaveTitle(/Automation Exercise/)
    await page.context().storageState({path: STORAGE_STATE})

    })