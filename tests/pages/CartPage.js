import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async open() {
    await this.page.goto(this.base + '/cart.html');
  }

  async getCartCount() {
    if (await this.cartBadge.count() === 0) return 0;
    return Number(await this.cartBadge.textContent());
  }

  async removeItemByName(name) {
    const items = this.cartItems;
    const count = await items.count();
    for (let i = 0; i < count; i++) {
      const item = items.nth(i);
      const title = await item.locator('.inventory_item_name').textContent();
      if (title && title.trim() === name) {
        await item.locator('button:has-text("Remove")').click();
        return true;
      }
    }
    return false;
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
