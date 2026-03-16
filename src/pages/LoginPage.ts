import { Browser } from 'webdriverio';

export class LoginPage {
    private driver: Browser;
    private locPrefix: string;
    private region: string;

    constructor(driver: Browser, region: string) {
        this.driver = driver;
        this.region = region.toUpperCase();
        this.locPrefix = this.getLocatorPrefix(region);
    }

    private getLocatorPrefix(region: string): string {
        switch (region.toUpperCase()) {
            case 'MW': return 'com.betway.mw:id/';
            case 'TZ': return 'com.betway.tz:id/';
            case 'GH': return 'com.betway.gh:id/';
            case 'BW': return 'com.betway.bw:id/';
            case 'MZ': return 'mz.co.betway.mozambique:id/';
            case 'ZM': return 'betway.zambia:id/';
            case 'ZA': return 'com.betwayafrica.za:id/';
            default: return 'com.betway.mw:id/'; // Default to MW if unspecified
        }
    }

    // --- Locators ---
    private get toolbarLogin() { return this.driver.$(`id=${this.locPrefix}toolbarLogin`); }
    private get toolbarRegister() { return this.driver.$(`id=${this.locPrefix}toolbarRegister`); } // Just in case, as per user comment
    private get mobileNumberInput() { return this.driver.$(`id=${this.locPrefix}loginMobileNumber`); }
    private get passwordInput() { return this.driver.$(`id=${this.locPrefix}passwordInput`); }
    private get signInBtn() { return this.driver.$(`id=${this.locPrefix}loginSignIn`); }
    private get signUpBtnPopup() { return this.driver.$(`id=${this.locPrefix}loginSignUp`); }

    // Hamburger menu locators
    private get hamburgerMenuOpen() { return this.driver.$('~Open'); }
    private get drawerLogin() { return this.driver.$(`id=${this.locPrefix}drawerLogin`); }
    private get drawerSignUp() { return this.driver.$(`id=${this.locPrefix}drawerSignUp`); }

    // Signup view locators
    private get loginInSignup() { return this.driver.$('~Login'); } // Accessibility ID

    // Miscellaneous
    private get showPasswordEye() { return this.driver.$('~Show password'); }
    private get closeBtn() { return this.driver.$('android=new UiSelector().resourceId("modal-close-btn")'); }

    // Casino locators
    private get casinoTab() {
        const name = this.region === 'MZ' ? 'Jogos' : 'Casino';
        return this.driver.$(`~${name}`);
    }
    private get favouriteGame() { return this.driver.$('android=new UiSelector().description("Favourite Game").instance(0)'); }
    private get playBtn() { return this.driver.$('android=new UiSelector().text("Play")'); }

    // New Locators
    private get aviator() { return this.driver.$('android=new UiSelector().text("aviator")'); }
    private get topNavMoreItems() { return this.driver.$(`id=${this.locPrefix}topNavMoreItems`); }
    private get luckyNumbers() { return this.driver.$('android=new UiSelector().text("lucky numbers")'); }
    private get betgames() { return this.driver.$('android=new UiSelector().text("betgames")'); }
    private get virtuals() { return this.driver.$('android=new UiSelector().text("virtuals")'); }
    private get liveCasino() { return this.driver.$('android=new UiSelector().text("live casino")'); }
    private get esports() { return this.driver.$('android=new UiSelector().text("esports")'); }
    private get sport() { return this.driver.$('android=new UiSelector().text("SPORT")'); }
    private get bookingCodeIcon() { return this.driver.$('android=new UiSelector().text("Codesicon")'); }
    private get addToBetslip() { return this.driver.$('android=new UiSelector().description("Add To Betslip")'); }
    private get loginInBetslip() { return this.driver.$('android=new UiSelector().description("Login")'); }
    private get swipeBet() { return this.driver.$('android=new UiSelector().text("Swipe Beticon")'); }
    private get continueInSwipeBet() { return this.driver.$('android=new UiSelector().description("Continue")'); }
    private get filterButton() { return this.driver.$('android=new UiSelector().className("android.widget.Image").instance(1)'); }
    private get languageSelector() { return this.driver.$(`id=${this.locPrefix}languageSelector`); }
    private get englishOption() { return this.driver.$('android=new UiSelector().text("English")'); }


    private async scrollToAccessibilityId(accessibilityId: string) {
        const selector = `android=new UiScrollable(new UiSelector().scrollable(true).instance(0)).scrollIntoView(new UiSelector().description("${accessibilityId}"))`;
        return await this.driver.$(selector);
    }

    // --- Actions ---
    async clickToolbarLogin() {
        const btn = await this.toolbarLogin;
        await btn.waitForDisplayed({ timeout: 15000 });
        await btn.click();
    }

    async isToolbarLoginDisplayed() {
        return await (await this.toolbarLogin).isDisplayed();
    }

    async clickHamburgerMenu() {
        const menu = await this.hamburgerMenuOpen;
        await menu.waitForDisplayed({ timeout: 15000 });
        await menu.click();
    }

    async clickDrawerLogin() {
        await (await this.drawerLogin).click();
    }

    async isDrawerLoginDisplayed() {
        return await (await this.drawerLogin).isDisplayed();
    }

    async clickDrawerSignUp() {
        const btn = await this.drawerSignUp;
        await btn.waitForDisplayed({ timeout: 15000 });
        await btn.click();
    }

    async isMobileFieldDisplayed() {
        return await (await this.mobileNumberInput).isDisplayed();
    }

    async isPasswordFieldDisplayed() {
        return await (await this.passwordInput).isDisplayed();
    }

    async isSignInBtnDisplayed() {
        return await (await this.signInBtn).isDisplayed();
    }

    async enterMobile(number: string) {
        const field = await this.mobileNumberInput;
        await field.clearValue();
        if (number !== '') {
            await field.setValue(number);
        }
    }

    async enterPassword(password: string) {
        const field = await this.passwordInput;
        await field.clearValue();
        if (password !== '') {
            await field.setValue(password);
        }
    }

    async clickSignIn() {
        await (await this.signInBtn).click();
    }

    async clickSignUpFromPopup() {
        const btn = await this.signUpBtnPopup;
        await btn.waitForDisplayed({ timeout: 5000 });
        await btn.click();
    }

    async clickLoginInSignup() {
        await this.scrollToAccessibilityId('Login');
        const btn = await this.loginInSignup;
        await btn.waitForDisplayed({ timeout: 15000 });
        await btn.click();
    }

    async isLoginInSignupDisplayed() {
        await this.scrollToAccessibilityId('Login');
        const btn = await this.loginInSignup;
        return await btn.waitForDisplayed({ timeout: 15000 }).then(() => true).catch(() => false);
    }

    async closeLoginPopupFallback() {
        try {
            const closeBtn = await this.closeBtn;
            await closeBtn.waitForDisplayed({ timeout: 3000 });
            await closeBtn.click();
        } catch (e) {
            await this.driver.back();
        }
    }

    async toggleShowPassword() {
        const eye = await this.showPasswordEye;
        await eye.waitForDisplayed({ timeout: 3000 });
        await eye.click();
    }

    async isShowPasswordEyeDisplayed() {
        return await (await this.showPasswordEye).isDisplayed();
    }

    async clickCasinoTab() {
        const tab = await this.casinoTab;
        await tab.waitForDisplayed({ timeout: 15000 });
        await tab.click();
    }

    async clickPlayOnFavouriteGame() {
        const game = await this.toolbarLogin;
        await game.waitForDisplayed({ timeout: 15000 });
        await game.click();
    }

    // --- Composite Methods for Refactoring ---

    async navigateToCasinoAndPlay() {
        await this.clickCasinoTab();
        await this.clickPlayOnFavouriteGame();
    }

    async navigateToCasinoSectionAndPlay(section: 'betgames' | 'virtuals' | 'live' | 'aviator' | 'esports') {
        await this.clickCasinoTab();
        await this.clickMenuDropdown();
        switch (section) {
            case 'betgames': await this.clickBetgames(); break;
            case 'virtuals': await this.clickVirtuals(); break;
            case 'live': await this.clickLiveCasino(); break;
            case 'aviator': await this.clickAviator(); break;
            case 'esports': await this.clickEsports(); break;
        }
        await this.clickPlayOnFavouriteGame();
    }

    async navigateToRegister() {
        await this.clickCasinoTab();
        await this.clickToolbarRegister();
    }

    async navigateToLoginViaBookingCode() {
        await this.clickSport();
        await this.clickBookingCodeIcon();
        await this.clickAddToBetslip();
        await this.clickLoginInBetslip();
    }

    async navigateToEsports() {
        await this.clickSport();
        try { await this.clickMenuDropdown(); }
        catch (e) {
            console.log("Menu dropdown not found")
        }
        await this.clickEsports();
    }

    async navigateToSwipeBet() {
        await this.clickSport();
        await this.clickSwipeBet();
        await this.clickContinueInSwipeBet();
    }

    async clickToolbarRegister() {
        const btn = await this.toolbarRegister;
        await btn.waitForDisplayed({ timeout: 15000 });
        await btn.click();
    }

    // New Action Methods
    async clickAviator() {
        const el = await this.aviator;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickMenuDropdown() {
        const el = await this.topNavMoreItems;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickLuckyNumbers() {
        const el = await this.luckyNumbers;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickBetgames() {
        const el = await this.betgames;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickVirtuals() {
        const el = await this.virtuals;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickLiveCasino() {
        const el = await this.liveCasino;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickEsports() {
        const el = await this.esports;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickSport() {
        const el = await this.sport;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickBookingCodeIcon() {
        const el = await this.bookingCodeIcon;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickAddToBetslip() {
        const el = await this.addToBetslip;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickLoginInBetslip() {
        const el = await this.loginInBetslip;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickSwipeBet() {
        const el = await this.swipeBet;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickContinueInSwipeBet() {
        const el = await this.continueInSwipeBet;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async clickFilterButton() {
        const el = await this.filterButton;
        await el.waitForDisplayed({ timeout: 10000 });
        await el.click();
    }

    async selectEnglishLanguage() {
        console.log('Attempting to switch language to English...');
        await this.clickHamburgerMenu();

        try {
            const selector = await this.languageSelector;
            await selector.waitForDisplayed({ timeout: 10000 });
            await selector.click();

            const english = await this.englishOption;
            await english.waitForDisplayed({ timeout: 10000 });
            await english.click();

            console.log('English selected. Waiting 5 seconds for reload...');
            await this.driver.pause(5000);
        } catch (e: any) {
            console.log('Language selector not found or already in English: ' + e.message);
            // Close the menu if we opened it but didn't find the selector
            await this.driver.back();
        }
    }
}
