import { Page, Locator } from '@playwright/test'; 
import * as fs from 'fs'; 
export class ReviewsPage { 
    readonly page: Page; readonly reviews: Locator; 
    constructor(page: Page) { 
        
        this.page = page; this.reviews = page.locator('div[data-hook="review"]'); 
    } 
    async saveReviewsToFile() 
    { 
        const reviewTexts = await this.reviews.allTextContents(); 
        
        fs.writeFileSync('TopReviews.txt', reviewTexts.join('\n\n')); } 
}