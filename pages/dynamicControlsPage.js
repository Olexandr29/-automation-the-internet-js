const BasePage = require('../pages/basePage');
const { By, until, Key } = require('selenium-webdriver');
const Reporter = require("../utils/reporter");
const FooterComponent = require("../pages/components/footerComponent");

class DynamicControlsPage extends BasePage {
    constructor(driver) {   
        super(driver);

        this.footer = new FooterComponent(driver);

        this.locators = {
            header : By.xpath("//div[@class='example']//h4"),
            paragraph : By.tagName("p"),
            checkboxSectionSubheader : By.xpath("//h4[text()='Remove/add']"),
            checkbox : By.id("checkbox"),
            checkboxForClick : By.xpath("//input[@type='checkbox']"),
            checkboxContainer : By.xpath("//form[@id='checkbox-example']//div[.//input[@type='checkbox']]"),
            buttonInCheckboxSection : By.xpath("//form[@id='checkbox-example']//button"),
            removeBtn : By.xpath("//button[text()='Remove']"),
            addBtn : By.xpath("//button[text()='Add']"),
            waitTxt : By.xpath("//div[@id='loading']"),
            progressBar : By.xpath("//img[@src='/img/ajax-loader.gif']"),
            txtFromRemovedCheckbox : By.xpath("//div[text()=' A checkbox']"),
            messageInCheckboxSection : By.xpath("//form[@id='checkbox-example']//p[@id='message']"),
            inputSectionSubheader : By.xpath("//h4[text()='Enable/disable']"),
            inputField : By.xpath("//input[@type='text']"),
            buttonInInputSection : By.xpath("//form[@id='input-example']//button"),
            enableBtn : By.xpath("//button[text()='Enable']"),
            disableBtn : By.xpath("//button[text()='Disable']"),
            messageInInputSection : By.xpath("//form[@id='input-example']//p[@id='message']")
        }
}

    async isHeaderDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.header, expectedResult);
    }
    
    async isParagraphDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.paragraph, expectedResult);
    }

    async isCheckboxSectionSubheaderDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.checkboxSectionSubheader, expectedResult);
    }

    async waitUntilCheckboxisEnabled() {
        return await this.waitUntilElementIsEnabled(this.locators.checkboxForClick)
    }

    async isChecboxDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.checkboxContainer, expectedResult);
    }

    async getCheckboxText() {
        return await this.getText(this.locators.checkboxContainer);
    }

    async isCheckboxChecked() {
        return (await this.find(this.locators.checkboxForClick)).isSelected()
    }

    async clickOnCheckbox() {
        return await this.click(this.locators.checkboxForClick, `Click on the Checkbox`);
    }

    async isRemoveButotnDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.buttonInCheckboxSection, expectedResult);
    }

    async clickOnRemoveBtn() {
        return await this.click(this.locators.removeBtn, `Click on the Remove button`);
    }

    async clickOnAddBtn() {
        return await this.click(this.locators.addBtn, `Click on the Add button`);
    }
    
    async isInputSubheaderDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.inputSectionSubheader, expectedResult);
    }

    async isInputFieldDisplayed() {
        return await this.isElementDisplayed(this.locators.inputField)
    }

    async isEnableButtonDisplayed(expectedResult) {
        return await this.isCorrectElementDisplayed(this.locators.buttonInInputSection, expectedResult);
    } 

    async getWaitText() {
        return await this.getText(this.locators.waitTxt)
    }

    async isWaitTxtDisplayed(expectedResult) {
        return await this.isElementDisplayed(this.locators.waitTxt) &&
                    (await this.getWaitText() === expectedResult)
    }

    async isProgressBarDisplayed() {
        return await this.isElementDisplayed(this.locators.progressBar);
    }

    async isWaitTextAndProgressBarDisplayed(expectedResult){
        return (
            await this.isWaitTxtDisplayed(expectedResult) &&
            await this.isProgressBarDisplayed()
        );
    }

    async waitUntilCheckboxAbsent() {
        return await this.waitUntilElementAbsent(this.locators.checkbox);
    }

    async isCheckboxAbsentOrHidden() {
        await this.waitUntilCheckboxAbsent()
        const checkboxes = await this.driver.findElements(this.locators.checkbox);
        return checkboxes.length === 0 || !(await checkboxes[0].isDisplayed())
    }

    async getBtnTxtInCheckboxSection() {
        return await this.getText(this.locators.buttonInCheckboxSection);
    }

    async isBtnTxtChangedFromRemoveToAdd(expectedButtonTitle) {
        return await this.getBtnTxtInCheckboxSection() === expectedButtonTitle;
    }

    async getMsgAfterRemove() {
        return await this.getText(this.locators.messageInCheckboxSection) ;

    }
    async isMsgAfterRemoveDisplayed(expectedMsg) {
        return await this.isCorrectElementDisplayed(this.locators.messageInCheckboxSection, expectedMsg);
    }
    
    async isBtnTxtChangedFromAddToRemove(expectedButtonTitle) {
        return await this.getBtnTxtInCheckboxSection() === expectedButtonTitle;
    }

    async getMsgAfterAdd() {
        return await this.getText(this.locators.messageInCheckboxSection) ;
    }
    async isMsgAfterAddDisplayed(expectedMsg) {
        return await this.isCorrectElementDisplayed(this.locators.messageInCheckboxSection, expectedMsg);
    }

    async getTxtFromRemovedCheckbox() {
        return await this.getText(this.locators.txtFromRemovedCheckbox);
    }

    async isCorrectTxtDisplayedAfterRemoveCheckbox(expectedText) {
        return await this.isCorrectElementDisplayed(this.locators.txtFromRemovedCheckbox, expectedText);
    }

    async getAmountOfDisplayedTxtFromChekbox() {
        const txtElements = await this.findElements(this.locators.txtFromRemovedCheckbox)
        return txtElements.length
    }

    async waitUntilInputIsEnabled() {
        return await this.waitUntilElementIsEnabled(this.locators.inputField);
    }
    
    async isInputFieldEnabled() {
        const inputFieldEl = await this.find(this.locators.inputField)
        return await inputFieldEl.isEnabled();
    }

     async clickOnEnableBtn() {
        return await this.click(this.locators.enableBtn, `Click on the Enable button`);
    }

     async getBtnTxtInInputSection() {
        return await this.getText(this.locators.buttonInInputSection)
    }

    async isBtnTxtChangedFromEnableToDisable(expectedBtnTitle) {
        return await this.getBtnTxtInInputSection() === expectedBtnTitle;
    }

    async getMsgAfterEnable() {
        return await this.getText(this.locators.messageInInputSection) 
    }

    async isMsgAfterEnableDisplayed(expectedMsg) {
        return await this.isCorrectElementDisplayed(this.locators.messageInInputSection, expectedMsg); 
    }

    async enterValueIntoInputField(value) {
        return await this.type(this.locators.inputField, value, 'Input');
    }

    async getEnteredTextFromInputField() {
        return await this.getAttributeValue(this.locators.inputField);
    }

    async clickOnDisableBtn() {
        return await this.click(this.locators.disableBtn, `Click on the Disable button`);
    }

     async isBtnTxtChangedFromDisableToEnable(expectedTxt) {
        const button = await this.find(this.locators.buttonInInputSection);
        await this.wait(until.elementTextIs(button, expectedTxt));
        return await this.getBtnTxtInInputSection() === expectedTxt;
    }

    async getMsgAfterDisable() {
        return await this.getText(this.locators.messageInInputSection); 
    }

     async isMsgAfterDisableDisplayed(expectedMsg) {
        return await this.isCorrectElementDisplayed(this.locators.messageInInputSection, expectedMsg);
    }

    async waitUntilInputDisabled() {
        return await this.waitUntilElementIsDisabled(this.locators.inputField);
    }

    async isCorrectEnteredTextDisplayed(enteredText) {
        return await this.isElementDisplayed(this.locators.inputField) &&
        (await this.getEnteredTextFromInputField() === enteredText);
    }

    async focusCheckbox() {
        await Reporter.step(`Navigate to the Checkbox via Tab key`, async () => {
        const targetCheckbox = await this.find(this.locators.checkboxForClick);
        return await this.focusElementByTab(targetCheckbox, 10);
        });
    }

    async isChedckboxFocused() {
        const targetCheckbox = await this.find(this.locators.checkboxForClick);
        return await this.isElementFocused(targetCheckbox);
    }

    async pressSpaceToCheckUncheckCheckbox() {
        return await this.pressKey(this.locators.checkboxForClick, Key.SPACE, "to change the Checkbox state");
    }

    async focusRemoveBtn() {
        await Reporter.step(`Navigate to the Remove button via Tab key`, async () => {
        const targetRemoveBtn = await this.find(this.locators.removeBtn);
        return await this.focusElementByTab(targetRemoveBtn, 10);
        });
    }

    async isRemoveBtnFocused() {
        const targetRemoveBtn = await this.find(this.locators.removeBtn);
        return await this.isElementFocused(targetRemoveBtn);
    }

     async pressEnterOnRemoveBtn() {
        return await this.pressKey(this.locators.removeBtn, Key.ENTER, "on Remove button");
    }

     async focusAddBtn() {
        await Reporter.step(`Navigate to the Add button via Tab key`, async () => {
        const targetAddBtn = await this.find(this.locators.addBtn);
        return await this.focusElementByTab(targetAddBtn, 10);
        });
    }

    async isAddBtnFocused() {
        const targetAddBtn = await this.find(this.locators.addBtn);
        return await this.isElementFocused(targetAddBtn);
    }

    async pressEnterOnAddBtn() {
        return await this.pressKey(this.locators.addBtn, Key.ENTER, "on Add button");
    }

    async focusEnableBtn() {
        await Reporter.step(`Navigate to the Enable button via Tab key`, async () => {
        const targetEnableBtn = await this.find(this.locators.enableBtn);
        return await this.focusElementByTab(targetEnableBtn, 10);
        });
    }

    async isEnableBtnFocused() {
        const targetEnableBtn = await this.find(this.locators.enableBtn);
        return await this.isElementFocused(targetEnableBtn);
    }

    async pressEnterOnEnableBtn() {
        return await this.pressKey(this.locators.enableBtn, Key.ENTER, "on Enable button");
    }

    async focusInputField() {
        await Reporter.step(`Navigate to the Input field via Tab key`, async () => {
        const targetInputField = await this.find(this.locators.inputField);
        return await this.focusElementByTab(targetInputField, 10);
        });
    }

    async isInputFieldFocused() {
        const targetInputField = await this.find(this.locators.inputField);
        return await this.isElementFocused(targetInputField);
    }

    async focusDisableBtn() {
        await Reporter.step(`Navigate to the Disable button via Tab key`, async () => {
        const targetDisableBtn = await this.find(this.locators.disableBtn);
        return await this.focusElementByTab(targetDisableBtn, 10);
        });
    }

    async isDisableBtnFocused() {
        const targetDisableBtn = await this.find(this.locators.disableBtn);
        return await this.isElementFocused(targetDisableBtn);
    }

    async pressEnterOnDisableBtn() {
        return await this.pressKey(this.locators.disableBtn, Key.ENTER, "on Disable button");
    }


}

module.exports = DynamicControlsPage;