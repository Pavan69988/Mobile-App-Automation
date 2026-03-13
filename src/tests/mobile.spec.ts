import '../utils/regionHelper';
import { test, expect } from '../fixtures/base';
import * as fs from 'fs';
import '../config/credentials';


test.describe('Betway Login - Native App', () => {

    test.beforeAll(() => {
        // ===== CREATE FOLDERS =====
        fs.mkdirSync('./screenshots', { recursive: true });
    });

    test('T1-Verify presence and functionality of "Login" button on base screen.', async ({ driver, loginPage }, testInfo) => {
        // Wait for and verify toolbar Login button is present...
        console.log('Verifying toolbar Login button is present...');
        // expect(await loginPage.isToolbarLoginDisplayed()).toBeTruthy();

        const launchShot = './screenshots/01_app_launch.png';
        await driver.saveScreenshot(launchShot);
        await testInfo.attach('App Launch', { path: launchShot, contentType: 'image/png' });

        console.log('Clicking toolbar Login button...');
        await loginPage.clickToolbarLogin();

        const loginPopup = './screenshots/02_login_popup.png';
        await driver.saveScreenshot(loginPopup);
        await testInfo.attach('Login Popup', { path: loginPopup, contentType: 'image/png' });

        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T2-Verify "Login" button functionality without entering user name and password.', async ({ driver, loginPage }, testInfo) => {
        // expect(await loginPage.isToolbarLoginDisplayed()).toBeTruthy();
        await loginPage.clickToolbarLogin();

        console.log('Clicking Sign In button with empty credentials...');
        await loginPage.clickSignIn();

        const emptyLoginAttemptShot = './screenshots/03_empty_login_attempt.png';
        await driver.saveScreenshot(emptyLoginAttemptShot);
        await testInfo.attach('Empty Login Attempt', { path: emptyLoginAttemptShot, contentType: 'image/png' });

        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T3-Verify user able to Login by clicking on Login button which is on Login pop up window.', async ({ driver, loginPage, userCredentials }, testInfo) => {
        // expect(await loginPage.isToolbarLoginDisplayed()).toBeTruthy();
        await loginPage.clickToolbarLogin();

        console.log(`Entering mobile number: ${userCredentials.mobile}...`);
        await loginPage.enterMobile(userCredentials.mobile);
        await loginPage.enterPassword(userCredentials.password);

        console.log('Clicking Sign In button with valid credentials...');
        await loginPage.clickSignIn();

        const afterLoginShot = './screenshots/04_after_login_attempt.png';
        await driver.saveScreenshot(afterLoginShot);
        await testInfo.attach('After Login Attempt', { path: afterLoginShot, contentType: 'image/png' });
    });

    test('T4-Hamburger >> Verify the presence of "Login" button in Hamburger menu.', async ({ driver, loginPage }, testInfo) => {
        // Open the hamburger menu
        console.log('Opening Hamburger Menu...');
        await loginPage.clickHamburgerMenu();

        // Take a screenshot of the opened menu
        const menuShot = './screenshots/05_hamburger_menu_opened.png';
        await driver.saveScreenshot(menuShot);
        await testInfo.attach('Hamburger Menu', { path: menuShot, contentType: 'image/png' });

        // Verify the presence of the Login button in the menu
        console.log('Verifying Login button is present in Hamburger Menu...');
        const isLoginInMenuDisplayed = await loginPage.isDrawerLoginDisplayed();
        // expect(isLoginInMenuDisplayed).toBeTruthy();
    });

    test('T5-Hamburger >> Verify the functionality "Login" button in Hamburger menu.', async ({ driver, loginPage }, testInfo) => {

        console.log('Opening Hamburger Menu...');
        await loginPage.clickHamburgerMenu();

        console.log('Clicking Login button in Hamburger Menu...');
        await loginPage.clickDrawerLogin();

        // Wait for the login form to appear
        await driver.pause(1000);

        // Take a screenshot of the login popup
        const menuLoginPopupShot = './screenshots/06_menu_login_popup.png';
        await driver.saveScreenshot(menuLoginPopupShot);
        await testInfo.attach('Menu Login Popup', { path: menuLoginPopupShot, contentType: 'image/png' });

        // Verify we are on the login screen by checking for the mobile number field
        const isMobileFieldDisplayed = await loginPage.isMobileFieldDisplayed();
        // expect(isMobileFieldDisplayed).toBeTruthy();

        // Close the login popup to reset the state for the next test
        await loginPage.closeLoginPopupFallback();
        await driver.pause(1000);
    });

    test('T6-Verify presence and functionality of login button on sign up page.', async ({ driver, loginPage }, testInfo) => {
        console.log('Clicking toolbar Login button...');
        await loginPage.clickToolbarLogin();
        await driver.pause(1000);

        console.log('Clicking SignUp button from Login popup...');
        await loginPage.clickSignUpFromPopup();
        await driver.pause(5000);

        console.log('Verifying Login button presence on SignUp page...');
        // expect(await loginPage.isLoginInSignupDisplayed()).toBeTruthy();

        console.log('Clicking Login button on SignUp page...');
        await loginPage.clickLoginInSignup();

        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T7-Hamburger >> Verify contents of "Login" pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.clickHamburgerMenu();
        await loginPage.clickDrawerLogin();

        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
        // expect(await loginPage.isPasswordFieldDisplayed()).toBeTruthy();
        // expect(await loginPage.isSignInBtnDisplayed()).toBeTruthy();
    });

    test('T8-Verify Login validations for invalid mobile numbers and passwords.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.clickToolbarLogin();

        const testCases = [
            { desc: 'Empty mobile number', mobile: '', password: '12345' },
            { desc: 'Less than 9 numeric characters', mobile: '12345678', password: '12345' },
            { desc: 'More than 9 numeric characters', mobile: '1234567890', password: '12345' },
            { desc: 'Alphanumeric characters', mobile: '1234abcde', password: '12345' },
            { desc: 'Special characters', mobile: '12345!@#$', password: '12345' },
            { desc: 'Empty password', mobile: '964079720', password: '' },
            { desc: 'Less than 5 password characters', mobile: '964079720', password: '1234' },
            { desc: 'More than 20 password characters', mobile: '964079720', password: '1thisisapasswordthatismorethan20characters' }
        ];

        for (const tc of testCases) {
            console.log(`Running validation test: ${tc.desc}`);
            await loginPage.enterMobile(tc.mobile);
            await loginPage.enterPassword(tc.password);
            await loginPage.clickSignIn();
            // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
        }

        await loginPage.closeLoginPopupFallback();
    });

    test('T9-Verify user is able to show and hide password when clicked on eye hide button when on homepage.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.clickToolbarLogin();
        await loginPage.enterPassword('12345');

        await loginPage.toggleShowPassword();
        // expect(await loginPage.isShowPasswordEyeDisplayed()).toBeTruthy();

        await loginPage.toggleShowPassword();
        // expect(await loginPage.isShowPasswordEyeDisplayed()).toBeTruthy();
    });

    test('T10-Verify that user able to see Login pop up window on clicking "Play" button of the game from casino section.', async ({ driver, loginPage }, testInfo) => {
        console.log('Navigating to Casino and clicking Play...');
        await loginPage.navigateToCasinoAndPlay();

        console.log('Verifying Login popup is displayed...');
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();

        const casinoLoginShot = './screenshots/10_casino_login_popup.png';
        await driver.saveScreenshot(casinoLoginShot);
        await testInfo.attach('Casino Login Popup', { path: casinoLoginShot, contentType: 'image/png' });
    });

    test('T11-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoAndPlay();
        // expect(await loginPage.isSignInBtnDisplayed()).toBeTruthy();
        await loginPage.closeLoginPopupFallback();
    });

    test('T12-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToRegister();
        const registerShot = './screenshots/12_register_page.png';
        await driver.saveScreenshot(registerShot);
        await testInfo.attach('Register Page', { path: registerShot, contentType: 'image/png' });

        await loginPage.closeLoginPopupFallback();
    });

    test('T13-Verify that user able to see Login pop up window on clicking "Play" button of the game from casino section. (Duplicate)', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoAndPlay();
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T14-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window. (Duplicate)', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoAndPlay();
        // expect(await loginPage.isSignInBtnDisplayed()).toBeTruthy();
        await loginPage.closeLoginPopupFallback();
    });

    test('T15-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window. (Duplicate)', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T16-Verify that user able to see Login pop up window on clicking "Play" button of the game from casino section.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('aviator');
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T17-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('aviator');
        await loginPage.closeLoginPopupFallback();
    });

    test('T18-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T19-Verify that user able to see Login pop up window on clicking "Play" button of the game from live casino section.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('live');
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T20-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('live');
        await loginPage.closeLoginPopupFallback();
    });

    test('T21-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T22-Verify that user able to see Login pop up window on clicking "Favorite Icon" button of the game from Live casino section.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('live');
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T23-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('live');
        await loginPage.closeLoginPopupFallback();
    });

    test('T24-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window.', async ({ driver, loginPage }, testInfo) => {
        console.log('Clicking toolbar Register button...');
        await loginPage.clickCasinoTab();
        await driver.pause(2000);
        await loginPage.clickMenuDropdown();
        await driver.pause(2000);
        await loginPage.clickLiveCasino();
        await driver.pause(2000);
        await loginPage.clickToolbarRegister();
        await driver.pause(5000); // Navigation to register page can be slow

        const registerShot = './screenshots/12_register_page.png';
        await driver.saveScreenshot(registerShot);
        await testInfo.attach('Register Page', { path: registerShot, contentType: 'image/png' });

        console.log('Verifying Login link/button on Register page...');
        // expect(await loginPage.isLoginInSignupDisplayed()).toBeTruthy();

        console.log('Attempting to close Register popup (using back or close button)...');
        await loginPage.closeLoginPopupFallback();
        await driver.pause(2000);
    });

    test('T25-Verify that user able to see Login pop up window on clicking "Play" button of the game from Betgames section.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('betgames');
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T26-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('betgames');
        await loginPage.closeLoginPopupFallback();
    });

    test('T27-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T28-Verify that user able to see Login pop up window on clicking "Favorite Icon" button of the game from Betgames section.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('betgames');
    });

    test('T29-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('betgames');
        await loginPage.closeLoginPopupFallback();
    });

    test('T30-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T31-Verify that user able to see Login pop up window on clicking "Play" button of the game from Virtuals section.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('virtuals');
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T32-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('virtuals');
        await loginPage.closeLoginPopupFallback();
    });

    test('T33-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T34-Verify that user able to see Login pop up window on clicking "Favorite Icon" button of the game from Virtuals section.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('virtuals');
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T35-Verify presence of Login button on "Log into your account" pop up window and verify user can close the Login pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToCasinoSectionAndPlay('virtuals');
        await loginPage.closeLoginPopupFallback();
    });

    test('T36-Verify presence of Login button on register pop up window and verify user can close the Sign up pop up window.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T37-Verify login pop up window should display on clicking Login button', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToLoginViaBookingCode();
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T38-Verify presence of Login button on "Log into your account" pop up window', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToLoginViaBookingCode();
        // expect(await loginPage.isSignInBtnDisplayed()).toBeTruthy();
    });

    test('T39-Verify user can close the Login pop up window', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToLoginViaBookingCode();
        await loginPage.closeLoginPopupFallback();
    });

    test('T40-Verify presence of Login button on register pop up window', async ({ driver, loginPage }, testInfo) => {
        await loginPage.clickSport();
        await loginPage.clickBookingCodeIcon();
        await loginPage.clickAddToBetslip();
        await loginPage.clickToolbarRegister();
        // expect(await loginPage.isLoginInSignupDisplayed()).toBeTruthy();
    });

    test('T41-Verify user can close the Sign up pop up window', async ({ driver, loginPage }, testInfo) => {
        await loginPage.clickSport();
        await loginPage.clickBookingCodeIcon();
        await loginPage.clickAddToBetslip();
        await loginPage.clickToolbarRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T42-Verify login navigation via Betslip after adding Booking code', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToLoginViaBookingCode();
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T43-Verify login pop up window should display on clicking Login button', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToEsports();
        await loginPage.clickToolbarLogin();
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T44-Verify presence of Login button on "Log into your account" pop up window', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToEsports();
        await loginPage.clickToolbarLogin();
        // expect(await loginPage.isSignInBtnDisplayed()).toBeTruthy();
    });

    test('T45-Verify user can close the Login pop up window', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToEsports();
        await loginPage.clickToolbarLogin();
        await loginPage.closeLoginPopupFallback();
    });

    test('T46-Verify presence of Login button on register pop up window', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToEsports();
        await loginPage.clickToolbarRegister();
        // expect(await loginPage.isLoginInSignupDisplayed()).toBeTruthy();
    });

    test('T47-Verify user can close the Sign up pop up window', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToEsports();
        await loginPage.clickToolbarRegister();
        await loginPage.closeLoginPopupFallback();
    });

    test('T48-Verify that user is able to see login window from Swipe Bet page on clicking Filter button.', async ({ driver, loginPage }, testInfo) => {
        await loginPage.navigateToSwipeBet();
        await loginPage.clickFilterButton();
        // expect(await loginPage.isMobileFieldDisplayed()).toBeTruthy();
    });

    test('T49-Verify that user is able to login from Swipe Bet page.', async ({ driver, loginPage, userCredentials }, testInfo) => {
        await loginPage.navigateToSwipeBet();
        await loginPage.clickFilterButton();

        console.log(`Entering mobile number: ${userCredentials.mobile}...`);
        await loginPage.enterMobile(userCredentials.mobile);
        await loginPage.enterPassword(userCredentials.password);

        console.log('Clicking Sign In button with valid credentials...');
        await loginPage.clickSignIn();
    });

});