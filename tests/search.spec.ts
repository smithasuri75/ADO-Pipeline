import { test, expect, Locator } from '@playwright/test';

test.describe('Search Functionality', () => {
    let searchBox: Locator;

    test.beforeEach(async ({ page }) => {
        await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
        searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and' });
    });

    // ... (previous test sections remain the same)

    test.describe('Combined Search Scenarios', () => {
        test('Weight Specification Search', async ({ page }) => {
            // Test 1 Kg products
            await searchBox.fill('1 Kg');
            await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Cauliflower - 1 Kg' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Potato - 1 Kg' })).toBeVisible();

            // Test 1/4 Kg products
            await searchBox.clear();
            await searchBox.fill('1/4 Kg');
            await expect(page.getByRole('heading', { name: 'Strawberry - 1/4 Kg' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Raspberry - 1/4 Kg' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Almonds - 1/4 Kg' })).toBeVisible();
        });

        test('Price Based Search', async ({ page }) => {
            // Search for Brocolli (known to have price 120)
            await searchBox.fill('Brocolli');
             await page.waitForLoadState('networkidle')
            // Verify the product is visible and has the correct price
            await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
            const priceElement = page.locator('.product-price').filter({ hasText: '120' });
            await expect(priceElement).toBeVisible();

            
        });

        test('Combined Weight and Product Type', async ({ page }) => {
            // First verify Potato exists before searching
            await searchBox.fill('Potato');
            await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Potato - 1 Kg' })).toBeVisible();
            
            // Then try combined search
            await searchBox.clear();
            await searchBox.fill('Potato 1');
             await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Potato - 1 Kg' })).not.toBeVisible();
            
            // Test berry products with specific weight
            await searchBox.clear();
            await searchBox.fill('Strawberry');
             await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Strawberry - 1/4 Kg' })).toBeVisible();
        });

        test('Price and Category Combination', async ({ page }) => {
            // Search for expensive vegetable (Brocolli)
            await searchBox.fill('Brocolli');
             await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
            await expect(page.locator('.product-price').filter({ hasText: '120' })).toBeVisible();
            
            // Search for cheaper fruit (Apple)
            await searchBox.clear();
            await searchBox.fill('Apple');
            await page.waitForLoadState('networkidle')
            const applePriceElement = page.locator('.product-price').filter({ hasText: '72' });
            await expect(page.getByRole('heading', { name: 'Apple - 1 Kg' })).toBeVisible();
            await expect(applePriceElement).toBeVisible();
        });
    });

    test.describe('Category Based Search', () => {
        test('Vegetable Category', async ({ page }) => {
            // Test common vegetables
            await searchBox.fill('Potato');
             await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Potato - 1 Kg' })).toBeVisible();
            
            // Test seasonal vegetables
            await searchBox.clear();
            await searchBox.fill('Beans');
             await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Beans - 1 Kg' })).toBeVisible();
            
  
        });

        test('Fruit Category', async ({ page }) => {
            const productHeading = page.getByRole('heading');
            
            // Test common fruits
            await searchBox.fill('Apple');
            await expect(productHeading.filter({ hasText: 'Apple - 1 Kg' })).toBeVisible();
            
            await searchBox.clear();
            await searchBox.fill('Mango');
            await expect(productHeading.filter({ hasText: 'Mango - 1 Kg' })).toBeVisible();
            
            // Test berries category
            await searchBox.clear();
            await searchBox.fill('berry');
            await expect(productHeading.filter({ hasText: 'Strawberry - 1/4 Kg' })).toBeVisible();
            await expect(productHeading.filter({ hasText: 'Raspberry - 1/4 Kg' })).toBeVisible();
        });

        test('Dry Fruits Category', async ({ page }) => {
            const productHeading = page.getByRole('heading');
            
            // Test nuts
            await searchBox.fill('Cashew');
            await expect(productHeading.filter({ hasText: 'Cashews - 1 Kg' })).toBeVisible();
            
            // Test mixed dry fruits
            await searchBox.clear();
            await searchBox.fill('Almond');
            await expect(productHeading.filter({ hasText: 'Almonds - 1/4 Kg' })).toBeVisible();
        });

        test('Category Cross-Verification', async ({ page }) => {
            // Search vegetables and verify no fruits appear
            await searchBox.fill('Potato');
             await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Potato - 1 Kg' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Apple - 1 Kg' })).not.toBeVisible();
            
            // Search fruits and verify no vegetables appear
            await searchBox.clear();
            await searchBox.fill('Apple');
             await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Apple - 1 Kg' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Potato - 1 Kg' })).not.toBeVisible();
            
            // Search dry fruits and verify other categories don't appear
            await searchBox.clear();
            await searchBox.fill('Cashew');
             await page.waitForLoadState('networkidle')
            await expect(page.getByRole('heading', { name: 'Cashews - 1 Kg' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Apple - 1 Kg' })).not.toBeVisible();
            await expect(page.getByRole('heading', { name: 'Potato - 1 Kg' })).not.toBeVisible();
        });
    });
});