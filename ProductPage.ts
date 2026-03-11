import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {

    page: Page;
    firstProduct: Locator;
    quantity: Locator;

    constructor(page: Page) {

        this.page = page;

        this.firstProduct = page.locator('.s-main-slot .s-result-item h2 a').first();
        this.quantity = page.locator('#quantity');
    }

    async clickFirstProduct() {

        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.firstProduct.click()
        ]);

        await newPage.waitForLoadState();
        this.page = newPage;
    }

    async verifyQuantity() {

        const qty = await this.quantity.inputValue();
        console.log("Quantity:", qty);

        expect(Number(qty)).toBeGreaterThanOrEqual(1);
    }
}