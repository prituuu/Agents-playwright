import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.items = page.locator('.inventory_item');
    this.sortSelect = page.locator('.product_sort_container');
    this.cartLink = page.locator('.shopping_cart_link');
    this.burgerMenu = page.locator('#react-burger-menu-btn');
  }

  async ensureLoaded() {
    await this.items.first().waitFor({ state: 'visible' });
  }

  async addFirstNItems(n = 1) {
    const count = await this.items.count();
    for (let i = 0; i < Math.min(n, count); i++) {
      const item = this.items.nth(i);
      await item.locator('button:has-text("Add to cart")').click();
    }
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(optionText) {
    await this.sortSelect.selectOption({ label: optionText });
  }

  async openMenu() {
    // Try a normal click first; if an overlay intercepts pointer events
    // retry with a forced click as a fallback to make the action resilient.
    try {
      await this.burgerMenu.click();
    } catch (e) {
      await this.page.locator('#react-burger-menu-btn').click({ force: true });
    }
  }
}
