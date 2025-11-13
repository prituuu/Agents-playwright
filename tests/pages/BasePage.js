// POM: BasePage
export class BasePage {
  constructor(page) {
    this.page = page;
    this.base = 'https://www.saucedemo.com';
  }

  async goto(path = '') {
    await this.page.goto(this.base + path);
  }
}
