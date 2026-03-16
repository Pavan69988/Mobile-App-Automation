import { test as base } from '@playwright/test';
import { remote } from 'webdriverio';
import { Browser } from 'webdriverio';
import { LoginPage } from '../pages/LoginPage';
import { Credentials, getCredentialsForRegion } from '../config/credentials';
import { REGION_TEST_MAP } from '../config/regionTestMap';

// Type definitions for the fixture
type AppiumWorkerFixtures = {
    sharedDriver: Browser;
    region: string;
};

type AppiumFixtures = {
    driver: Browser;
    loginPage: LoginPage;
    userCredentials: Credentials;
    autoSkipByRegion: void;
};

const getAppPackageForRegion = (region: string) => {
    switch (region.toUpperCase()) {
        case 'MW': return 'com.betway.mw';
        case 'TZ': return 'com.betway.tz';
        case 'GH': return 'com.betway.gh';
        case 'BW': return 'com.betway.bw';
        case 'MZ': return 'mz.co.betway.mozambique';
        case 'ZM': return 'betway.zambia';
        case 'ZA': return 'com.betwayafrica.za';
        default: return 'com.betway.mw';
    }
}

// TODO: If activities are different per region, map them here. For now defaulting to the one provided initially for MW/MZ.
const getAppActivityForRegion = (region: string) => {
    return 'mz.co.betway.mozambique.ui.views.main.MainActivity'; // Placeholder activity assumption
}

export const test = base.extend<AppiumFixtures, AppiumWorkerFixtures>({
    region: [async ({ }, use) => {
        const r = process.env.REGION || 'MW';
        console.log(`Setting up tests for REGION: ${r}`);
        await use(r);
    }, { scope: 'worker' }],

    sharedDriver: [async ({ region }, use) => {
        const appPackage = getAppPackageForRegion(region);
        const appActivity = getAppActivityForRegion(region);

        const capabilities = {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:deviceName': 'Samsung Galaxy A03 Core',
            'appium:udid': 'R7AW605668E', // NOTE: may need to be dynamic or configured per test runner
            'appium:appPackage': appPackage,
            'appium:appActivity': appActivity,
            'appium:noReset': true,
            'appium:fullReset': false,
            'appium:forceAppLaunch': true,
            'appium:autoGrantPermissions': true,
            'appium:disableWindowAnimation': true,
            'appium:skipUnlock': true,
        };

        const appiumOptions = {
            hostname: '127.0.0.1',
            port: 4723,
            logLevel: 'error' as const,
            capabilities,
        };

        console.log(`Connecting to Appium worker session for package: ${appPackage}...`);
        const driver = await remote(appiumOptions);

        await use(driver);

        console.log('Closing Appium worker session...');
        await driver.deleteSession();
    }, { scope: 'worker' }],

    driver: async ({ sharedDriver, region }, use, testInfo) => {
        const appPackage = getAppPackageForRegion(region);
        console.log(`Resetting and Launching app package: ${appPackage} for test...`);
        try {
            await sharedDriver.terminateApp(appPackage, {});
            await sharedDriver.execute('mobile: clearApp', { appId: appPackage });
        } catch (e: any) {
            console.log('Notice: Could not clear app data (' + e.message + ')');
        }
        await sharedDriver.activateApp(appPackage);

        // Handle Potential Android Permission Popups (Notifications, etc)
        console.log('Checking for any notification/permission popups...');
        try {
            // The standard Android 13+ Notification exact button ID:
            const allowBtn = await sharedDriver.$('id=com.android.permissioncontroller:id/permission_allow_button');
            await allowBtn.waitForDisplayed({ timeout: 5000 });
            console.log('Permission popup detected. Clicking Allow...');
            await allowBtn.click();
        } catch (e) {
            console.log('No permission popup detected, continuing...');
        }

        // --- NEW: Language Switching for Specific Regions ---
        if (['MZ', 'TZ'].includes(region.toUpperCase())) {
            console.log(`Region ${region} detected. Switching language to English...`);
            const loginPage = new LoginPage(sharedDriver, region);
            await loginPage.selectEnglishLanguage();
        }

        try {
            await use(sharedDriver);
        } finally {
            if (testInfo.status !== 'passed' && testInfo.status !== 'skipped') {
                console.log(`Test "${testInfo.title}" ${testInfo.status}. Taking failure screenshot...`);
                // Ensure screenshots folder exists (redundant but safe)
                const screenshotDir = './screenshots';
                const screenshotName = `failure_${testInfo.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
                const screenshotPath = `${screenshotDir}/${screenshotName}`;

                await sharedDriver.saveScreenshot(screenshotPath);
                await testInfo.attach('failure-screenshot', {
                    path: screenshotPath,
                    contentType: 'image/png'
                });
            }
        }
    },

    loginPage: async ({ driver, region }, use) => {
        const loginPage = new LoginPage(driver, region);
        await use(loginPage);
    },

    userCredentials: async ({ region }, use) => {
        const creds = getCredentialsForRegion(region);
        await use(creds);
    },

    autoSkipByRegion: [async ({ region }, use, testInfo) => {
        const title = testInfo.title;
        // Extract T1, T2, T16 etc
        const match = title.match(/^T\d+/);
        if (match) {
            const testId = match[0];
            const allowedTests = REGION_TEST_MAP[region.toUpperCase()] || [];
            if (!allowedTests.includes(testId)) {
                // console.log(`Skipping ${testId} for region ${region}`);
                test.skip(true, `Skipping ${testId} for region ${region}`);
            }
        }
        await use();
    }, { scope: 'test', auto: true }]
});

export { expect } from '@playwright/test';
