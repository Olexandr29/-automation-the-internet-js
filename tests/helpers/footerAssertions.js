const assert = require('assert');
const FooterData = require('../../testData/footerData');

async function verifyFooter(footer) {
    assert.strictEqual(await footer.isFooterDisplayed(FooterData.FOOTER), true, `The footer '${FooterData.FOOTER}' is not displayed`);
    assert.strictEqual(await footer.isSeleniumLinkDisplayed(FooterData.SELENIUM_TEXT), true, `The link ${FooterData.SELENIUM_TEXT} is not displayed`);
    assert.strictEqual(await footer.isSauceLabsLinkDisplayed(FooterData.SAUCE_LABS_TEXT), true, `The link ${FooterData.SAUCE_LABS_TEXT} is not displayed`);
}

module.exports = { verifyFooter };