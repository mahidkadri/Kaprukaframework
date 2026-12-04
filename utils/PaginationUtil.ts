import { expect, Locator } from '@playwright/test';

export class PaginationUtil {

    static async clickUntilAllProductsLoaded(
        loadMoreButton: Locator,
        products: Locator
    ): Promise<void> {

        while (await loadMoreButton.isVisible()) {

            // Wait until Load More button is enabled
            await expect(loadMoreButton).toBeEnabled();

            // Get current product count
            const previousProductCount = await products.count();
       // Explicitly scroll Load More button into view
            await loadMoreButton.evaluate(element => {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                    inline: 'nearest'
                });
            });

            // Wait for scrolling animation to finish
            await expect(loadMoreButton).toBeInViewport();

            // Click Load More
            await loadMoreButton.click();

            // Wait until new products are loaded
            await expect.poll(
                () => products.count(),
                { timeout: 15000 }
            ).toBeGreaterThan(previousProductCount);
        }

        console.log('All products loaded:', await products.count());
    }
}