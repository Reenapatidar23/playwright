import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { ScreenshotUtil } from '../utils/screenshotUtil';

test('Amazon POM Flow', async ({ page }) => {

    const home = new HomePage(page);
    const product = new ProductPage(page);

    await home.openAmazon();

    await home.hoverMobiles();

    await home.readMenuItems();

    await ScreenshotUtil.captureAndCompare(page,'amazon-home.png');

    await home.hoverAndClickDell();

    await home.searchProduct('Gaming Laptop');

    await product.clickFirstProduct();

    await product.verifyQuantity();

});