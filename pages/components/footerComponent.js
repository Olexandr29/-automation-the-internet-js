const {By} = require('selenium-webdriver');
const BasePage = require("../basePage");
const Reporter = require("../../utils/reporter");

class FooterComponent extends BasePage {
    constructor(driver) {
        super(driver);

        this.locators = {
        footer : By.xpath("//div[@style='text-align: center;']"),
        seleniumLink : By.linkText("Elemental Selenium"),
        sauceLabsLink : By.linkText("Sauce Labs")
        }
    }

  async isFooterDisplayed(expectedText) {
        return await Reporter.step(`Observe is the footer visible`, async () => {
        return (
            await this.isElementDisplayed(this.locators.footer) &&
            (await this.getText(this.locators.footer) === expectedText)
        )
    });
    }

    async isSeleniumLinkDisplayed(expectedLink) {
        return await Reporter.step(`Observe is the SELENIUM link visible`, async () => {
        return (
            await this.isElementDisplayed(this.locators.seleniumLink) &&
            (await this.getText(this.locators.seleniumLink) === expectedLink)
        )
    });
    }

    async isSauceLabsLinkDisplayed(expectedLink) {
        return await Reporter.step(`Observe is the SAUCE_LABS link visible`, async () => {
        return (
            await this.isElementDisplayed(this.locators.sauceLabsLink) &&
            (await this.getText(this.locators.sauceLabsLink) === expectedLink)
        )
    });
    }


}

module.exports = FooterComponent;