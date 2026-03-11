import { Page, Locator } from '@playwright/test';

export class HomePage {

    page: Page;
    mobilesMenu: Locator;
    menuItems: Locator;
    electronicsMenu: Locator;
    laptopsMenu: Locator;
    dellLink: Locator;
    searchBox: Locator;
    searchButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.mobilesMenu = page.getByText('Mobiles');
        this.menuItems = page.locator('#nav-xshop a');
        this.electronicsMenu = page.getByText('Electronics');
        this.laptopsMenu = page.getByText('Laptops & Accessories');
        this.dellLink = page.getByText('Dell');

        this.searchBox = page.locator('#twotabsearchtextbox');
        this.searchButton = page.locator('#nav-search-submit-button');
    }

    async openAmazon() {
        await this.page.goto('https://www.amazon.in');
    }

    async hoverMobiles() {
        await this.mobilesMenu.hover();
    }

    async readMenuItems() {

        const items = await this.menuItems.allTextContents();

        console.log("Menu Items:", items);
        console.log("Total Count:", items.length);
    }

    async hoverAndClickDell() {

        await this.electronicsMenu.hover();

        await this.laptopsMenu.waitFor({ state: 'visible' });
        await this.laptopsMenu.hover();

        await this.dellLink.waitFor({ state: 'visible' });
        await this.dellLink.click();
    }

    async searchProduct(product: string) {

        await this.searchBox.fill(product);
        await this.searchButton.click();
    }

}